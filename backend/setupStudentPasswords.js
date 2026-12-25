
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Student = require("./models/Student");

const students = [
  { email: "patrasrutisneha@gmail.com", password: "sruti123" },
  { email: "sandhya@gmail.com", password: "sandhya123" },
  { email: "rahul@gmail.com", password: "rahul123" },
  { email: "kaberi@gmail.com", password: "kaberi123" },
  { email: "laxmi@gmail.com", password: "laxmi123" },
  { email: "manini@gmail.com", password: "manini123" },
  { email: "lipsa@gmail.com", password: "Lipsa123" }
];

async function setupPasswords() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    for (const item of students) {
      const passwordHash = await bcrypt.hash(item.password, 12);

      const student = await Student.findOneAndUpdate(
        { email: item.email },
        { $set: { passwordHash } },
        { new: true }
      );

      if (student) {
        console.log(`${item.email} - Password secured successfully`);
      } else {
        console.log(`${item.email} - Student not found`);
      }
    }

    console.log("Student password setup completed!");
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

setupPasswords();
