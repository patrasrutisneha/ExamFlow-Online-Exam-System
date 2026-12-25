
import { useState, useEffect, useCallback } from "react";
import ExamManagement from "./ExamManagement";
import AdminResults from "./AdminResults";

const API_URL = "http://localhost:5000/api/students";
const EXAM_API = "http://localhost:5000/api/exams";
const RESULT_API = "http://localhost:5000/api/results";

// ADMIN TOKEN
function getAdminHeaders() {
  const token = localStorage.getItem("examflow_admin_token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

function AdminDashboard({ onLogout }) {
  const [students, setStudents] = useState([]);
  const [loadingStudents, setLoadingStudents] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [showExams, setShowExams] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const [examCount, setExamCount] = useState(0);
  const [resultCount, setResultCount] = useState(0);
  const [averagePercentage, setAveragePercentage] = useState(0);
  const [passCount, setPassCount] = useState(0);
  const [failCount, setFailCount] = useState(0);
  const [loadingStats, setLoadingStats] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    roll: "",
    email: "",
    studentPassword: "",
    course: "BCA",
    marks: "",
  });

  // LOAD STUDENTS
  const loadStudents = useCallback(async () => {
    try {
      setLoadingStudents(true);

      const response = await fetch(API_URL, {
        headers: getAdminHeaders(),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Could not load students.");
      }

      setStudents(
        (data.students || []).map(student => ({
          ...student,
          id: student._id,
        }))
      );
    } catch (error) {
      console.error(error);
      alert(error.message || "Could not connect to Student API.");
    } finally {
      setLoadingStudents(false);
    }
  }, []);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  // LOAD DASHBOARD STATISTICS
  const loadStatistics = async () => {
    try {
      setLoadingStats(true);

      const [examResponse, resultResponse] = await Promise.all([
        fetch(EXAM_API),
        fetch(RESULT_API, {
          headers: getAdminHeaders(),
        }),
      ]);

      const examData = await examResponse.json();
      const resultData = await resultResponse.json();

      if (!examResponse.ok || !examData.success) {
        throw new Error(examData.message || "Unable to load exams.");
      }

      if (!resultResponse.ok || !resultData.success) {
        throw new Error(resultData.message || "Unable to load results.");
      }

      const exams = examData.exams || [];
      const results = resultData.results || [];

      setExamCount(exams.length);
      setResultCount(results.length);

      const percentages = results.map(result => {
        if (result.percentage !== undefined) {
          return Number(result.percentage);
        }

        return result.total
          ? (Number(result.score) / Number(result.total)) * 100
          : 0;
      });

      const average = percentages.length
        ? percentages.reduce((sum, value) => sum + value, 0) /
          percentages.length
        : 0;

      setAveragePercentage(Number(average.toFixed(2)));
      setPassCount(percentages.filter(value => value >= 40).length);
      setFailCount(percentages.filter(value => value < 40).length);

      return true;
    } catch (error) {
      console.error("Dashboard statistics error:", error);
      alert(error.message || "Statistics refresh hela nahi.");
      return false;
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    loadStatistics();
  }, [showExams, showResults]);

  // STYLES
  const inputStyle = {
    width: "100%",
    padding: "13px",
    marginTop: "7px",
    marginBottom: "16px",
    border: "2px solid #64748b",
    borderRadius: "8px",
    boxSizing: "border-box",
    fontSize: "15px",
    color: "#111827",
    background: "#ffffff",
  };

  const labelStyle = {
    display: "block",
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: "14px",
    marginTop: "5px",
  };

  const buttonStyle = {
    padding: "11px 18px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "14px",
    color: "#ffffff",
  };

  // FORM CHANGE
  const handleChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // RESET FORM
  const resetForm = () => {
    setFormData({
      name: "",
      roll: "",
      email: "",
      studentPassword: "",
      course: "BCA",
      marks: "",
    });

    setEditId(null);
    setShowForm(false);
  };

  // ADD OR UPDATE STUDENT
  const handleSubmit = async e => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.roll.trim() ||
      !formData.email.trim() ||
      (!editId && !formData.studentPassword.trim())
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const duplicate = students.find(
      student =>
        student.roll.toLowerCase() ===
          formData.roll.trim().toLowerCase() &&
        student.id !== editId
    );

    if (duplicate) {
      alert("This roll number already exists!");
      return;
    }

    const payload = {
      name: formData.name.trim(),
      roll: formData.roll.trim(),
      email: formData.email.trim().toLowerCase(),
      course: formData.course,
      marks: Number(formData.marks) || 0,
    };

    if (formData.studentPassword.trim()) {
      payload.studentPassword = formData.studentPassword.trim();
    }

    try {
      const response = await fetch(
        editId ? `${API_URL}/${editId}` : API_URL,
        {
          method: editId ? "PUT" : "POST",
          headers: getAdminHeaders(),
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Student could not be saved.");
      }

      alert(
        editId
          ? "Student updated successfully!"
          : "Student added successfully!"
      );

      resetForm();
      await loadStudents();
    } catch (error) {
      console.error(error);
      alert(error.message || "Could not save student.");
    }
  };

  // EDIT STUDENT
  const handleEdit = student => {
    setFormData({
      name: student.name || "",
      roll: student.roll || "",
      email: student.email || "",
      studentPassword: "",
      course: student.course || "BCA",
      marks: student.marks ?? "",
    });

    setEditId(student.id);
    setShowForm(true);
  };

  // DELETE STUDENT
  const handleDelete = async id => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: getAdminHeaders(),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Student could not be deleted.");
      }

      alert("Student deleted successfully!");
      await loadStudents();
    } catch (error) {
      console.error(error);
      alert(error.message || "Could not delete student.");
    }
  };

  // SEARCH
  const filteredStudents = students.filter(student =>
    `${student.name} ${student.roll} ${student.email}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  // STUDENT PERFORMANCE
  const averageMarks = students.length
    ? Math.round(
        students.reduce(
          (sum, student) => sum + Number(student.marks || 0),
          0
        ) / students.length
      )
    : 0;

  if (loadingStudents) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#dbeafe",
        fontFamily: "Arial",
      }}>
        <h2>Loading students from MongoDB...</h2>
      </div>
    );
  }

  if (showExams) {
    return <ExamManagement onBack={() => setShowExams(false)} />;
  }

  if (showResults) {
    return <AdminResults onBack={() => setShowResults(false)} />;
  }

  const dashboardCards = [
    {
      title: "Total Students",
      value: students.length,
      description: "Registered Students",
      icon: "👨‍🎓",
      color: "linear-gradient(135deg, #1d4ed8, #172554)",
    },
    {
      title: "Total Exams",
      value: loadingStats ? "..." : examCount,
      description: "Available Examinations",
      icon: "📝",
      color: "linear-gradient(135deg, #7e22ce, #3b0764)",
    },
    {
      title: "Results Published",
      value: loadingStats ? "..." : resultCount,
      description: "Total Exam Attempts",
      icon: "📊",
      color: "linear-gradient(135deg, #059669, #064e3b)",
    },
    {
      title: "Average Percentage",
      value: loadingStats ? "..." : `${averagePercentage}%`,
      description: "Average Exam Performance",
      icon: "🏆",
      color: "linear-gradient(135deg, #ea580c, #7c2d12)",
    },
    {
      title: "Pass Results",
      value: loadingStats ? "..." : passCount,
      description: "40% or Above",
      icon: "✅",
      color: "linear-gradient(135deg, #047857, #064e3b)",
    },
    {
      title: "Fail Results",
      value: loadingStats ? "..." : failCount,
      description: "Below 40%",
      icon: "❌",
      color: "linear-gradient(135deg, #dc2626, #7f1d1d)",
    },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #bfdbfe, #ddd6fe, #e9d5ff)",
      fontFamily: "Arial, sans-serif",
      color: "#111827",
    }}>

      {/* HEADER */}
      <header style={{
        background: "linear-gradient(120deg, #0f172a, #1e3a8a, #4c1d95)",
        color: "white",
        padding: "22px 35px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "20px",
        boxShadow: "0 6px 20px rgba(15,23,42,0.35)",
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: "30px" }}>📝 ExamFlow</h1>
          <p style={{ color: "#dbeafe", margin: "6px 0 0" }}>
            ONLINE EXAMINATION PORTAL
          </p>
        </div>

        <div style={{ textAlign: "center" }}>
          <h2 style={{ margin: 0, color: "#ffffff" }}>Admin Dashboard</h2>
          <p style={{ margin: "6px 0 0", color: "#dbeafe" }}>
            Management Panel
          </p>
        </div>

        <button
          onClick={onLogout}
          style={{ ...buttonStyle, background: "#b91c1c" }}
        >
          Logout
        </button>
      </header>

      <main style={{
        padding: "30px",
        maxWidth: "1250px",
        margin: "auto",
      }}>

        <h2 style={{ color: "#172554", fontSize: "26px" }}>
          Welcome, Admin!
        </h2>

        <p style={{ color: "#334155", fontWeight: "600" }}>
          Manage students, examinations and results from here.
        </p>

        {/* DASHBOARD CARDS */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginTop: "25px",
        }}>
          {dashboardCards.map((card, index) => (
            <div key={index} style={{
              background: card.color,
              color: "white",
              padding: "24px",
              borderRadius: "15px",
              boxShadow: "0 8px 20px rgba(15,23,42,0.25)",
            }}>
              <div style={{ fontSize: "32px" }}>{card.icon}</div>

              <h3 style={{ margin: "12px 0", color: "white" }}>
                {card.title}
              </h3>

              <h1 style={{ margin: "8px 0", fontSize: "34px", color: "white" }}>
                {card.value}
              </h1>

              <p style={{ color: "#ffffff", opacity: 0.95 }}>
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* STUDENT PERFORMANCE */}
        <section style={{
          background: "linear-gradient(135deg, #172554, #312e81)",
          padding: "28px",
          borderRadius: "18px",
          marginTop: "30px",
          marginBottom: "28px",
          boxShadow: "0 8px 22px rgba(15,23,42,0.25)",
        }}>
          <h2 style={{ color: "white", marginTop: 0 }}>
            Student Performance
          </h2>

          <p style={{ color: "#dbeafe" }}>
            Individual student academic performance
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: "18px",
            marginTop: "20px",
          }}>
            {students.map(student => {
              const score = Math.min(
                100,
                Math.max(0, Number(student.marks) || 0)
              );

              const color =
                score >= 90 ? "#059669" :
                score >= 75 ? "#2563eb" :
                score >= 50 ? "#d97706" : "#dc2626";

              const status =
                score >= 90 ? "Excellent" :
                score >= 75 ? "Very Good" :
                score >= 50 ? "Good" : "Needs Improvement";

              return (
                <div key={student.id} style={{
                  background: "#ffffff",
                  border: "2px solid #94a3b8",
                  borderRadius: "14px",
                  padding: "18px",
                  display: "flex",
                  alignItems: "center",
                  gap: "15px",
                }}>
                  <div style={{
                    width: "70px",
                    height: "70px",
                    minWidth: "70px",
                    borderRadius: "50%",
                    background: `conic-gradient(${color} ${score}%, #cbd5e1 ${score}%)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}>
                    <div style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "50%",
                      background: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "bold",
                      color,
                    }}>
                      {score}%
                    </div>
                  </div>

                  <div>
                    <h3 style={{
                      color: "#111827",
                      fontSize: "14px",
                      margin: "0 0 7px",
                    }}>
                      {student.name}
                    </h3>

                    <p style={{
                      color: "#334155",
                      fontSize: "12px",
                      margin: "0 0 8px",
                    }}>
                      Roll: {student.roll}
                    </p>

                    <strong style={{ color, fontSize: "12px" }}>
                      {status}
                    </strong>
                  </div>
                </div>
              );
            })}
          </div>

          {students.length === 0 && (
            <p style={{ color: "white" }}>
              No student records available.
            </p>
          )}
        </section>

        {/* MANAGEMENT BUTTONS */}
        <div style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          margin: "28px 0",
        }}>
          <button
            onClick={() => setShowExams(true)}
            style={{ ...buttonStyle, background: "#6b21a8" }}
          >
            Manage Exams
          </button>

          <button
            onClick={() => setShowResults(true)}
            style={{ ...buttonStyle, background: "#047857" }}
          >
            View All Results
          </button>

          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            style={{ ...buttonStyle, background: "#1d4ed8" }}
          >
            + Add New Student
          </button>

          <button
            onClick={async () => {
              const refreshed = await loadStatistics();

              if (refreshed) {
                alert("Statistics successfully refreshed!");
              }
            }}
            disabled={loadingStats}
            style={{
              ...buttonStyle,
              background: loadingStats ? "#64748b" : "#0f766e",
              opacity: loadingStats ? 0.7 : 1,
              cursor: loadingStats ? "not-allowed" : "pointer",
            }}
          >
            {loadingStats ? "Refreshing..." : "Refresh Statistics"}
          </button>
        </div>

        {/* ADD / EDIT STUDENT FORM */}
        {showForm && (
          <section style={{
            background: "linear-gradient(135deg, #312e81, #4338ca, #6b21a8)",
            padding: "28px",
            borderRadius: "16px",
            marginBottom: "28px",
            boxShadow: "0 8px 22px rgba(30,27,75,0.3)",
          }}>
            <h2 style={{ color: "white", marginTop: 0 }}>
              {editId ? "Edit Student" : "Add New Student"}
            </h2>

            <form onSubmit={handleSubmit}>
              <label style={labelStyle}>Student Name</label>
              <input
                style={inputStyle}
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter student name"
                required
              />

              <label style={labelStyle}>Roll Number</label>
              <input
                style={inputStyle}
                name="roll"
                value={formData.roll}
                onChange={handleChange}
                placeholder="Enter roll number"
                required
              />

              <label style={labelStyle}>Email</label>
              <input
                style={inputStyle}
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                required
              />

              <label style={labelStyle}>Student Password</label>
              <input
                style={inputStyle}
                type="password"
                name="studentPassword"
                value={formData.studentPassword}
                onChange={handleChange}
                placeholder={editId ? "Leave blank to keep current password" : "Enter student password"}
                required={!editId}
              />

              <label style={labelStyle}>Course</label>
              <select
                style={inputStyle}
                name="course"
                value={formData.course}
                onChange={handleChange}
              >
                <option value="BCA">BCA</option>
                <option value="BBA">BBA</option>
                <option value="MCA">MCA</option>
              </select>

              <label style={labelStyle}>Marks</label>
              <input
                style={inputStyle}
                type="number"
                name="marks"
                value={formData.marks}
                onChange={handleChange}
                placeholder="Enter marks"
                min="0"
                max="100"
              />

              <div style={{
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
                marginTop: "8px",
              }}>
                <button
                  type="submit"
                  style={{ ...buttonStyle, background: "#047857" }}
                >
                  {editId ? "Update Student" : "Save Student"}
                </button>

                <button
                  type="button"
                  onClick={resetForm}
                  style={{ ...buttonStyle, background: "#991b1b" }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        {/* STUDENT RECORDS */}
        <section style={{
          background: "linear-gradient(135deg, #ffffff, #dbeafe)",
          padding: "25px",
          borderRadius: "16px",
          boxShadow: "0 8px 25px rgba(30,41,59,0.2)",
          border: "2px solid #64748b",
        }}>
          <h2 style={{ color: "#172554", marginTop: 0 }}>
            Student Records
          </h2>

          <input
            style={{
              ...inputStyle,
              maxWidth: "450px",
              border: "2px solid #475569",
            }}
            type="text"
            placeholder="Search by name, roll number or email..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />

          <div style={{ overflowX: "auto" }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: "850px",
            }}>
              <thead>
                <tr>
                  {[
                    "Sl. No.",
                    "Student Name",
                    "Roll Number",
                    "Course",
                    "Marks",
                    "Email",
                    "Actions",
                  ].map(heading => (
                    <th key={heading} style={{
                      padding: "15px",
                      textAlign: "left",
                      border: "1px solid #1e3a8a",
                      background: "linear-gradient(120deg, #172554, #1e40af)",
                      color: "#ffffff",
                      fontWeight: "bold",
                      fontSize: "14px",
                      whiteSpace: "nowrap",
                    }}>
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student, index) => (
                  <tr key={student.id}>
                    {[
                      index + 1,
                      student.name,
                      student.roll,
                      student.course,
                      student.marks,
                      student.email,
                    ].map((value, cellIndex) => (
                      <td key={cellIndex} style={{
                        padding: "14px",
                        border: "1px solid #94a3b8",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#111827",
                        background: index % 2 === 0 ? "#ffffff" : "#dbeafe",
                      }}>
                        {value}
                      </td>
                    ))}

                    <td style={{
                      padding: "12px",
                      border: "1px solid #94a3b8",
                      whiteSpace: "nowrap",
                      background: index % 2 === 0 ? "#ffffff" : "#dbeafe",
                    }}>
                      <button
                        onClick={() => handleEdit(student)}
                        style={{
                          ...buttonStyle,
                          background: "#c2410c",
                          marginRight: "6px",
                        }}
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(student.id)}
                        style={{
                          ...buttonStyle,
                          background: "#991b1b",
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan="7" style={{
                      padding: "25px",
                      textAlign: "center",
                      color: "#111827",
                      fontWeight: "bold",
                    }}>
                      No students found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
