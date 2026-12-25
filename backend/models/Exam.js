
const mongoose = require("mongoose");

const examSchema = new mongoose.Schema(
  {
    examId: {
      type: Number,
      required: true,
      unique: true
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    subject: {
      type: String,
      required: true,
      trim: true
    },

    duration: {
      type: Number,
      default: 30
    },

    marks: {
      type: Number,
      default: 20
    },

    color: {
      type: String,
      default: "#6366f1"
    },

    questions: [
      {
        question: {
          type: String,
          required: true
        },

        options: {
          type: [String],
          required: true
        },

        correctAnswer: {
          type: String,
          required: true
        }
      }
    ],

    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Exam", examSchema);
