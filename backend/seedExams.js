
require("dotenv").config();

const mongoose = require("mongoose");
const Exam = require("./models/Exam");

const exams = [
  { examId: 1, title: "UPSC Civil Services", subject: "IAS, IPS & IFS", duration: 30, marks: 20, color: "#6366f1" },
  { examId: 2, title: "UPSC NDA", subject: "National Defence Academy", duration: 30, marks: 20, color: "#0ea5e9" },
  { examId: 3, title: "UPSC CDS", subject: "Combined Defence Services", duration: 30, marks: 20, color: "#f97316" },
  { examId: 4, title: "SSC CGL", subject: "Combined Graduate Level", duration: 30, marks: 20, color: "#16a34a" },
  { examId: 5, title: "SSC CHSL", subject: "Combined Higher Secondary Level", duration: 30, marks: 20, color: "#9333ea" },
  { examId: 6, title: "SSC MTS", subject: "Multi Tasking Staff", duration: 30, marks: 20, color: "#db2777" },
  { examId: 7, title: "SSC GD Constable", subject: "General Duty Constable", duration: 30, marks: 20, color: "#0891b2" },
  { examId: 8, title: "RRB NTPC", subject: "Railway Non Technical Popular Categories", duration: 30, marks: 20, color: "#ca8a04" },
  { examId: 9, title: "RRB Group D", subject: "Railway Group D", duration: 30, marks: 20, color: "#4f46e5" },
  { examId: 10, title: "RRB ALP", subject: "Assistant Loco Pilot", duration: 30, marks: 20, color: "#dc2626" },
  { examId: 11, title: "IBPS PO", subject: "Bank Probationary Officer", duration: 30, marks: 20, color: "#0d9488" },
  { examId: 12, title: "IBPS Clerk", subject: "Bank Clerk Examination", duration: 30, marks: 20, color: "#7c3aed" },
  { examId: 13, title: "SBI PO", subject: "State Bank Probationary Officer", duration: 30, marks: 20, color: "#ea580c" },
  { examId: 14, title: "SBI Clerk", subject: "State Bank Clerk Examination", duration: 30, marks: 20, color: "#2563eb" },
  { examId: 15, title: "OPSC", subject: "Odisha Public Service Commission", duration: 30, marks: 20, color: "#059669" },
  { examId: 16, title: "OSSC CGL", subject: "Odisha Staff Selection Commission", duration: 30, marks: 20, color: "#be123c" },
  { examId: 17, title: "OSSSC RI / ARI / Amin", subject: "Odisha Revenue & Field Services", duration: 30, marks: 20, color: "#7e22ce" },
  { examId: 18, title: "Odisha Police Constable", subject: "Odisha Police Recruitment", duration: 30, marks: 20, color: "#0284c7" },
  { examId: 19, title: "Odisha Police SI", subject: "Sub Inspector Examination", duration: 30, marks: 20, color: "#65a30d" },
  { examId: 20, title: "Defence Agniveer", subject: "Indian Army Agniveer", duration: 30, marks: 20, color: "#c026d3" }
];

async function seedExams() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully!");

    for (const exam of exams) {
      await Exam.updateOne(
        { examId: exam.examId },
        {
          $set: {
            ...exam,
            isActive: true
          }
        },
        { upsert: true }
      );
    }

    console.log("20 Government Exams saved successfully!");
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedExams();
