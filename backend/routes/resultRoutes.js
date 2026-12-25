
const express = require("express");
const router = express.Router();

const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

const Result = require("../models/Result");
const Student = require("../models/Student");

// VERIFY STUDENT TOKEN
const authenticateStudent = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Login required. Please login again."
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    if (decoded.role !== "student") {
      return res.status(403).json({
        success: false,
        message: "Student access only."
      });
    }

    req.student = decoded;
    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired login token."
    });
  }
};

// VERIFY ADMIN TOKEN
const authenticateAdmin = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Admin login required."
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    if (decoded.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can access this action."
      });
    }

    req.admin = decoded;
    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired admin token."
    });
  }
};

// SAVE STUDENT RESULT
router.post("/", authenticateStudent, async (req, res) => {
  try {
    const student = await Student.findById(
      req.student.studentId
    );

    if (!student || student.roll !== req.student.roll) {
      return res.status(401).json({
        success: false,
        message: "Student account not found."
      });
    }

    const {
      examName,
      score,
      total,
      percentage,
      status,
      examDate,
      examTime
    } = req.body;

    if (
      !examName ||
      score === undefined ||
      total === undefined ||
      percentage === undefined ||
      !status
    ) {
      return res.status(400).json({
        success: false,
        message: "Required result details are missing."
      });
    }

    if (
      !Number.isFinite(Number(score)) ||
      !Number.isFinite(Number(total)) ||
      !Number.isFinite(Number(percentage)) ||
      Number(total) <= 0 ||
      Number(score) < 0 ||
      Number(score) > Number(total) ||
      Number(percentage) < 0 ||
      Number(percentage) > 100 ||
      !["Pass", "Fail"].includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid result details."
      });
    }

    const result = new Result({
      studentName: student.name,
      studentRoll: student.roll,
      studentEmail: student.email,
      studentCourse: student.course,
      examName,
      score: Number(score),
      total: Number(total),
      percentage: Number(percentage),
      status,
      examDate,
      examTime
    });

    await result.save();

    res.status(201).json({
      success: true,
      message: "Exam result saved successfully!",
      result
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET ALL RESULTS - ADMIN ONLY
router.get("/", authenticateAdmin, async (req, res) => {
  try {
    const results = await Result.find().sort({
      createdAt: -1
    });

    res.json({
      success: true,
      results
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET ONLY LOGGED-IN STUDENT RESULTS
router.get(
  "/student/:roll",
  authenticateStudent,
  async (req, res) => {
    try {
      if (req.params.roll !== req.student.roll) {
        return res.status(403).json({
          success: false,
          message: "You cannot access another student's results."
        });
      }

      const results = await Result.find({
        studentRoll: req.student.roll
      }).sort({
        createdAt: -1
      });

      res.json({
        success: true,
        results
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

// DELETE RESULT - ADMIN ONLY
router.delete(
  "/:id",
  authenticateAdmin,
  async (req, res) => {
    try {
      if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid result ID."
        });
      }

      const result = await Result.findByIdAndDelete(
        req.params.id
      );

      if (!result) {
        return res.status(404).json({
          success: false,
          message: "Result not found."
        });
      }

      res.json({
        success: true,
        message: "Result deleted successfully."
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

module.exports = router;
