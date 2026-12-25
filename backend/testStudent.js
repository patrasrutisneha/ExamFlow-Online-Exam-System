
const mongoose = require("mongoose");
require("dotenv").config();

const Student = require("./models/Student");

async function addTestStudent() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected Successfully!");

    const student = new Student({
      name: "Test Student",
      roll: "TEST001",
      course: "BCA",
      email: "teststudent001@gmail.com",
      marks: 85
    });

    await student.save();

    console.log("Student Added Successfully!");
    console.log(student);

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

addTestStudent();
