
const express = require("express");
const router = express.Router();

const Student = require("../models/Student");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// SAFE STUDENT DATA
function safeStudent(student) {
  const data = student.toObject();
  delete data.passwordHash;
  return data;
}

// ADMIN AUTHENTICATION
function verifyAdmin(req, res, next) {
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
        message: "Only admin can perform this action."
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired admin token."
    });
  }
}

// ADD STUDENT - ADMIN ONLY
router.post("/", verifyAdmin, async (req, res) => {
  try {
    const {
      name,
      roll,
      course,
      email,
      marks,
      studentPassword,
      password
    } = req.body;

    if (!name || !roll || !email) {
      return res.status(400).json({
        success: false,
        message: "Name, roll and email are required."
      });
    }

    const newStudent = new Student({
      name,
      roll,
      course,
      email: String(email).trim().toLowerCase(),
      marks
    });

    const plainPassword = studentPassword || password;

    if (plainPassword) {
      newStudent.passwordHash = await bcrypt.hash(
        String(plainPassword),
        12
      );
    }

    await newStudent.save();

    res.status(201).json({
      success: true,
      message: "Student added successfully!",
      student: safeStudent(newStudent)
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// GET ALL STUDENTS - ADMIN ONLY
router.get("/", verifyAdmin, async (req, res) => {
  try {
    const students = await Student.find().select("-passwordHash");

    res.json({
      success: true,
      students
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// STUDENT LOGIN - PUBLIC
router.post("/login", async (req, res) => {
  try {
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();

    const password = String(req.body.password || "");

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    const student = await Student.findOne({ email })
      .select("+passwordHash");

    if (!student || !student.passwordHash) {
      return res.status(401).json({
        success: false,
        message: "Account not found or password not configured."
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      student.passwordHash
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        success: false,
        message: "Server authentication is not configured."
      });
    }

    const token = jwt.sign(
      {
        studentId: student._id,
        roll: student.roll,
        role: "student"
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      success: true,
      message: "Student login successful!",
      token,
      student: safeStudent(student)
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// UPDATE STUDENT - ADMIN ONLY
router.put("/:id", verifyAdmin, async (req, res) => {
  try {
    const {
      name,
      roll,
      course,
      email,
      marks,
      studentPassword,
      password
    } = req.body;

    const updateData = {};

    if (name !== undefined) updateData.name = name;
    if (roll !== undefined) updateData.roll = roll;
    if (course !== undefined) updateData.course = course;

    if (email !== undefined) {
      updateData.email = String(email).trim().toLowerCase();
    }

    if (marks !== undefined) updateData.marks = marks;

    const plainPassword = studentPassword || password;

    if (plainPassword) {
      updateData.passwordHash = await bcrypt.hash(
        String(plainPassword),
        12
      );
    }

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true
      }
    );

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found."
      });
    }

    res.json({
      success: true,
      message: "Student updated successfully!",
      student: safeStudent(student)
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// DELETE STUDENT - ADMIN ONLY
router.delete("/:id", verifyAdmin, async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(
      req.params.id
    );

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found."
      });
    }

    res.json({
      success: true,
      message: "Student deleted successfully!"
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
