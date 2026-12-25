
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Import API Routes
const studentRoutes = require("./routes/studentRoutes");
const examRoutes = require("./routes/examRoutes");
const resultRoutes = require("./routes/resultRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");
  })
  .catch((error) => {
    console.log("MongoDB Error:", error.message);
  });

// Student API
app.use("/api/students", studentRoutes);

// Admin API
app.use("/api/admin", adminRoutes);

// Exam API
app.use("/api/exams", examRoutes);

// Result API
app.use("/api/results", resultRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("Welcome to ExamFlow Backend API!");
});

// Health Check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "ExamFlow API is working successfully!"
  });
});

// Server Start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`ExamFlow Server running on port ${PORT}`);
});
