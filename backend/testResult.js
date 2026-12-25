require("dotenv").config();
const mongoose = require("mongoose");
const Result = require("./models/Result");

async function testResult() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const result = new Result({
      studentName: "Test Student",
      studentRoll: "TEST001",
      studentEmail: "teststudent001@gmail.com",
      studentCourse: "BCA",
      examName: "UPSC Civil Services",
      score: 15,
      total: 20,
      percentage: 75,
      status: "Pass",
      examDate: new Date().toLocaleDateString(),
      examTime: new Date().toLocaleTimeString()
    });

    await result.save();

    console.log("Test Result Saved Successfully!");
    console.log(result);

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

testResult();