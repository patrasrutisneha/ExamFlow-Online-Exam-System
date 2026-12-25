
import { useState, useEffect } from "react";

import AvailableExams from "./AvailableExams";
import ExamPage from "./ExamPage";
import MyResults from "./MyResults";
import MyProfile from "./MyProfile";

const API_URL = "http://localhost:5000/api";

function StudentDashboard({ student: loggedInStudent, onLogout }) {
  const student = loggedInStudent || {
    name: "Student",
    roll: "",
    course: "BCA",
    email: "",
  };

  const [showExams, setShowExams] = useState(false);
  const [selectedExam, setSelectedExam] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [results, setResults] = useState([]);

  // LOAD RESULTS FROM MONGODB
  const loadResults = async () => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("examflow_results") || "[]"
      );

      const studentRoll = student.roll || student.rollNumber || "";
      const studentEmail = student.email || "";

      const localResults = Array.isArray(saved)
        ? saved.filter(
            (item) =>
              item.studentRoll === studentRoll ||
              item.studentEmail === studentEmail
          )
        : [];

      if (!studentRoll) {
        setResults(localResults);
        return;
      }

      const token = localStorage.getItem("examflow_token");

      if (!token) {
        setResults(localResults);
        return;
      }

      const response = await fetch(
        `${API_URL}/results/student/${encodeURIComponent(studentRoll)}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Could not load results from MongoDB");
      }

      const data = await response.json();

      const mongoResults = Array.isArray(data.results)
        ? data.results
        : [];

      const mergedResults = [...mongoResults];

      localResults.forEach((localItem) => {
        const alreadyExists = mongoResults.some(
          (mongoItem) =>
            (localItem._id && localItem._id === mongoItem._id) ||
            (
              localItem.examName === mongoItem.examName &&
              localItem.examDate === mongoItem.examDate &&
              localItem.score === mongoItem.score &&
              localItem.total === mongoItem.total
            )
        );

        if (!alreadyExists) {
          mergedResults.push(localItem);
        }
      });

      setResults(mergedResults);
    } catch (error) {
      console.log("MongoDB result loading error:", error);

      try {
        const saved = JSON.parse(
          localStorage.getItem("examflow_results") || "[]"
        );

        const studentResults = Array.isArray(saved)
          ? saved.filter(
              (item) =>
                item.studentRoll ===
                  (student.roll || student.rollNumber || "") ||
                item.studentEmail === (student.email || "")
            )
          : [];

        setResults(studentResults);
      } catch {
        setResults([]);
      }
    }
  };

  useEffect(() => {
    loadResults();
  }, [student.roll, student.rollNumber, student.email]);

  const totalExams = 20;
  const examsAttended = results.length;

  const averageScore =
    examsAttended > 0
      ? Math.round(
          results.reduce(
            (sum, item) =>
              sum +
              (Number(item.percentage) ||
                (Number(item.total) > 0
                  ? (Number(item.score) / Number(item.total)) * 100
                  : 0)),
            0
          ) / examsAttended
        )
      : 0;

  const recentResults = [...results].reverse().slice(0, 5);

  // SAVE RESULT SECURELY TO MONGODB
  const saveResult = async (result) => {
    try {
      const score = Number(
        result.score ?? result.obtainedMarks ?? 0
      );

      const total = Number(
        result.total ?? result.totalMarks ?? 20
      );

      const percentage =
        total > 0 ? Math.round((score / total) * 100) : 0;

      const newResult = {
        studentName: student.name,
        studentRoll: student.roll || student.rollNumber || "",
        studentEmail: student.email || "",
        studentCourse: student.course || "BCA",

        examName:
          result.examName ||
          result.examTitle ||
          selectedExam?.title ||
          "Government Exam",

        score,
        total,
        percentage,

        obtainedMarks: score,
        totalMarks: total,

        status: percentage >= 40 ? "Pass" : "Fail",

        examDate: new Date().toLocaleDateString(),
        examTime: new Date().toLocaleTimeString(),
      };

      const token = localStorage.getItem("examflow_token");

      if (!token) {
        alert("Login session expired. Please login again.");
        return;
      }

      const response = await fetch(`${API_URL}/results`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newResult),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "MongoDB result saving failed"
        );
      }

      const resultToSave = data.result;

      // SAVE A LOCAL COPY
      const saved = JSON.parse(
        localStorage.getItem("examflow_results") || "[]"
      );

      const allResults = Array.isArray(saved) ? saved : [];

      allResults.push(resultToSave);

      localStorage.setItem(
        "examflow_results",
        JSON.stringify(allResults)
      );

      setResults((previous) => [...previous, resultToSave]);

      alert("Exam result saved successfully in MongoDB!");

      setSelectedExam(null);
      setShowExams(false);
      setShowResults(true);
    } catch (error) {
      console.log("Result saving error:", error);
      alert(error.message || "Result could not be saved!");
    }
  };

  const openExams = () => {
    setShowExams(true);
    setShowResults(false);
    setShowProfile(false);
    setSelectedExam(null);
  };

  const openResults = () => {
    loadResults();
    setShowResults(true);
    setShowExams(false);
    setShowProfile(false);
    setSelectedExam(null);
  };

  const openProfile = () => {
    setShowProfile(true);
    setShowExams(false);
    setShowResults(false);
    setSelectedExam(null);
  };

  const goHome = () => {
    setShowExams(false);
    setShowResults(false);
    setShowProfile(false);
    setSelectedExam(null);
    loadResults();
  };

  if (selectedExam) {
    return (
      <ExamPage
        exam={selectedExam}
        onBack={() => setSelectedExam(null)}
        onSubmit={saveResult}
      />
    );
  }

  if (showExams) {
    return (
      <AvailableExams
        onBack={goHome}
        onStartExam={(exam) => setSelectedExam(exam)}
      />
    );
  }

  if (showResults) {
    return (
      <MyResults
        results={results}
        onBack={goHome}
      />
    );
  }

  if (showProfile) {
    return (
      <MyProfile
        student={student}
        onBack={goHome}
      />
    );
  }

  return (
    <div style={dashboardStyle}>
      <header style={headerStyle}>
        <div>
          <h1 style={logoStyle}>EXAMFLOW</h1>
          <p style={headerSubtitle}>SMART EXAM PORTAL</p>
        </div>

        <div style={headerRight}>
          <span style={studentHeaderName}>
            Welcome, {student.name}
          </span>

          <button style={logoutButton} onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      <main style={mainStyle}>
        <section style={welcomeStyle}>
          <div>
            <h1 style={welcomeTitle}>
              Welcome to Student Dashboard!
            </h1>

            <p style={welcomeText}>
              Learn, Practice and Test Your Knowledge.
            </p>

            <p style={studentInfo}>
              Student: <strong>{student.name}</strong>
              {" | "}
              Roll No: <strong>{student.roll || student.rollNumber || "N/A"}</strong>
              {" | "}
              Course: <strong>{student.course || "BCA"}</strong>
            </p>
          </div>

          <div style={welcomeEmoji}>🎓</div>
        </section>

        <h2 style={sectionTitle}>Dashboard Overview</h2>

        <section style={statsContainer}>
          <div style={{ ...statCard, ...totalExamCard }}>
            <div style={statIcon}>📝</div>
            <h3 style={whiteHeading}>Total Exams</h3>
            <h1 style={statNumber}>{totalExams}</h1>
            <p style={whiteDescription}>Available Examinations</p>
          </div>

          <div style={{ ...statCard, ...attendedCard }}>
            <div style={statIcon}>📚</div>
            <h3 style={whiteHeading}>Exams Attended</h3>
            <h1 style={statNumber}>{examsAttended}</h1>
            <p style={whiteDescription}>Completed Examinations</p>
          </div>

          <div style={{ ...statCard, ...averageCard }}>
            <div style={statIcon}>🏆</div>
            <h3 style={whiteHeading}>Average Score</h3>
            <h1 style={statNumber}>{averageScore}%</h1>
            <p style={whiteDescription}>Your Performance</p>
          </div>
        </section>

        <h2 style={sectionTitle}>Student Activities</h2>

        <section style={actionContainer}>
          <div style={{ ...actionCard, ...examActionCard }}>
            <div style={actionIcon}>📋</div>
            <h2 style={actionHeading}>Available Exams</h2>
            <p style={actionDescription}>
              Explore government job examinations and practice questions.
            </p>
            <button style={examButton} onClick={openExams}>
              Start Exam →
            </button>
          </div>

          <div style={{ ...actionCard, ...resultsActionCard }}>
            <div style={actionIcon}>📊</div>
            <h2 style={actionHeading}>My Results</h2>
            <p style={actionDescription}>
              Check your examination marks and performance history.
            </p>
            <button style={resultsButton} onClick={openResults}>
              View Results →
            </button>
          </div>

          <div style={{ ...actionCard, ...profileActionCard }}>
            <div style={actionIcon}>👤</div>
            <h2 style={actionHeading}>My Profile</h2>
            <p style={actionDescription}>
              View your personal and academic information.
            </p>
            <button style={profileButton} onClick={openProfile}>
              View Profile →
            </button>
          </div>
        </section>

        <section style={recentSection}>
          <div style={recentHeader}>
            <h2 style={recentTitle}>Recent Examination Results</h2>
            <button style={viewAllButton} onClick={openResults}>
              View All
            </button>
          </div>

          {recentResults.length === 0 ? (
            <div style={emptyResults}>
              <div style={{ fontSize: "40px" }}>📚</div>
              <h3>No Results Available</h3>
              <p>You have not attended any examination yet.</p>
              <button style={startButton} onClick={openExams}>
                Start Your First Exam
              </button>
            </div>
          ) : (
            <div style={tableWrapper}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    <th style={thStyle}>Exam Name</th>
                    <th style={thStyle}>Obtained Marks</th>
                    <th style={thStyle}>Total Marks</th>
                    <th style={thStyle}>Percentage</th>
                    <th style={thStyle}>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {recentResults.map((item, index) => {
                    const percentage =
                      Number(item.percentage) ||
                      (Number(item.total) > 0
                        ? Math.round(
                            (Number(item.score) / Number(item.total)) * 100
                          )
                        : 0);

                    return (
                      <tr key={item._id || index}>
                        <td style={tdStyle}>
                          {item.examName || "Government Exam"}
                        </td>

                        <td style={tdStyle}>
                          {item.obtainedMarks ?? item.score ?? 0}
                        </td>

                        <td style={tdStyle}>
                          {item.totalMarks ?? item.total ?? 20}
                        </td>

                        <td style={tdStyle}>{percentage}%</td>

                        <td style={tdStyle}>
                          <span
                            style={{
                              ...statusBadge,
                              background: percentage >= 40 ? "#dcfce7" : "#fee2e2",
                              color: percentage >= 40 ? "#166534" : "#991b1b",
                            }}
                          >
                            {percentage >= 40 ? "Pass" : "Fail"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      <footer style={footerStyle}>
        <h3>EXAMFLOW</h3>
        <p>Smart Exam Portal | Learn • Practice • Succeed</p>
        <p>© 2026 ExamFlow. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

// ================= STYLES =================

const dashboardStyle = {
  minHeight: "100vh",
  background: "#eef2ff",
  fontFamily: "Arial, sans-serif",
  color: "#1e293b",
};

const headerStyle = {
  background: "linear-gradient(120deg, #172554, #3730a3, #4f46e5)",
  color: "white",
  padding: "20px 5%",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "15px",
  boxShadow: "0 5px 18px rgba(30, 41, 59, 0.25)",
};

const logoStyle = {
  margin: 0,
  fontSize: "27px",
  fontWeight: "bold",
  letterSpacing: "2px",
};

const headerSubtitle = {
  margin: "5px 0 0",
  fontSize: "11px",
  letterSpacing: "2px",
};

const headerRight = {
  display: "flex",
  alignItems: "center",
  gap: "18px",
  flexWrap: "wrap",
};

const studentHeaderName = {
  fontWeight: "bold",
  fontSize: "15px",
};

const logoutButton = {
  background: "#ffffff",
  color: "#312e81",
  border: "none",
  borderRadius: "8px",
  padding: "10px 20px",
  fontWeight: "bold",
  cursor: "pointer",
};

const mainStyle = {
  width: "90%",
  maxWidth: "1250px",
  margin: "auto",
  padding: "30px 0 45px",
};

const welcomeStyle = {
  background: "linear-gradient(120deg, #1e40af, #4338ca, #6d28d9)",
  color: "white",
  borderRadius: "18px",
  padding: "30px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "20px",
  flexWrap: "wrap",
  boxShadow: "0 8px 22px rgba(67, 56, 202, 0.25)",
};

const welcomeTitle = { margin: "0 0 10px", fontSize: "27px" };
const welcomeText = { margin: "0 0 15px", fontSize: "15px", opacity: 0.95 };
const studentInfo = { margin: 0, fontSize: "13px", lineHeight: 1.8 };
const welcomeEmoji = { fontSize: "65px" };
const sectionTitle = { margin: "30px 0 18px", fontSize: "22px", color: "#1e1b4b" };

const statsContainer = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "20px",
};

const statCard = {
  borderRadius: "16px",
  padding: "23px",
  minHeight: "165px",
  boxSizing: "border-box",
  boxShadow: "0 8px 20px rgba(30, 41, 59, 0.15)",
};

const totalExamCard = { background: "linear-gradient(135deg, #2563eb, #1e3a8a)" };
const attendedCard = { background: "linear-gradient(135deg, #9333ea, #581c87)" };
const averageCard = { background: "linear-gradient(135deg, #059669, #064e3b)" };
const statIcon = { fontSize: "30px", marginBottom: "10px" };
const whiteHeading = { color: "#ffffff", margin: "5px 0", fontSize: "17px" };
const statNumber = { color: "#ffffff", fontSize: "35px", margin: "8px 0" };
const whiteDescription = { color: "#ffffff", opacity: 0.9, fontSize: "13px", margin: 0 };

const actionContainer = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
  gap: "20px",
};

const actionCard = {
  borderRadius: "16px",
  padding: "25px",
  minHeight: "235px",
  boxSizing: "border-box",
  boxShadow: "0 8px 20px rgba(30, 41, 59, 0.16)",
};

const examActionCard = { background: "linear-gradient(145deg, #1d4ed8, #1e3a8a)" };
const resultsActionCard = { background: "linear-gradient(145deg, #7e22ce, #581c87)" };
const profileActionCard = { background: "linear-gradient(145deg, #ea580c, #9a3412)" };
const actionIcon = { fontSize: "35px", marginBottom: "12px" };
const actionHeading = { color: "#ffffff", margin: "5px 0 12px", fontSize: "20px" };
const actionDescription = { color: "#ffffff", opacity: 0.9, fontSize: "14px", lineHeight: 1.6, minHeight: "45px" };

const examButton = {
  background: "#ffffff",
  color: "#1d4ed8",
  border: "none",
  borderRadius: "8px",
  padding: "11px 18px",
  fontWeight: "bold",
  cursor: "pointer",
  marginTop: "10px",
};

const resultsButton = { ...examButton, color: "#7e22ce" };
const profileButton = { ...examButton, color: "#c2410c" };

const recentSection = {
  background: "#ffffff",
  borderRadius: "16px",
  padding: "25px",
  marginTop: "30px",
  boxShadow: "0 5px 18px rgba(30, 41, 59, 0.08)",
};

const recentHeader = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "12px",
  flexWrap: "wrap",
  marginBottom: "20px",
};

const recentTitle = { margin: 0, color: "#1e1b4b", fontSize: "20px" };
const viewAllButton = { background: "#312e81", color: "white", border: "none", borderRadius: "7px", padding: "9px 16px", cursor: "pointer", fontWeight: "bold" };
const emptyResults = { textAlign: "center", padding: "30px 10px", color: "#64748b" };
const startButton = { background: "linear-gradient(120deg, #2563eb, #4338ca)", color: "white", border: "none", borderRadius: "8px", padding: "12px 20px", cursor: "pointer", fontWeight: "bold", marginTop: "10px" };
const tableWrapper = { width: "100%", overflowX: "auto" };
const tableStyle = { width: "100%", borderCollapse: "collapse", minWidth: "650px" };
const thStyle = { background: "linear-gradient(120deg, #312e81, #4f46e5)", color: "white", padding: "14px", textAlign: "left", fontSize: "13px" };
const tdStyle = { padding: "14px", borderBottom: "1px solid #e2e8f0", fontSize: "13px" };
const statusBadge = { display: "inline-block", padding: "6px 12px", borderRadius: "20px", fontWeight: "bold", fontSize: "12px" };

const footerStyle = {
  background: "linear-gradient(120deg, #172554, #312e81)",
  color: "white",
  textAlign: "center",
  padding: "22px",
};

export default StudentDashboard;
