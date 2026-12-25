
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    roll: {
      type: String,
      required: true,
      unique: true
    },
    course: {
      type: String,
      default: "BCA"
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    marks: {
      type: Number,
      default: 0
    },
    passwordHash: {
      type: String,
      select: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
