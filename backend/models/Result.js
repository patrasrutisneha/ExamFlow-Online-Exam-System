const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: true
    },
    studentRoll: {
      type: String,
      required: true
    },
    studentEmail: {
      type: String,
      required: true
    },
    studentCourse: {
      type: String,
      default: "BCA"
    },
    examName: {
      type: String,
      required: true
    },
    score: {
      type: Number,
      required: true
    },
    total: {
      type: Number,
      required: true
    },
    percentage: {
      type: Number,
      required: true
    },
    status: {
      type: String,
      enum: ["Pass", "Fail"],
      required: true
    },
    examDate: String,
    examTime: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Result", resultSchema);