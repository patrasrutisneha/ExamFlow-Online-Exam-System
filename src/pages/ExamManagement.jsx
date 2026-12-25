
import { useState, useEffect } from "react";

const API_URL = "http://localhost:5000/api/exams";

function ExamManagement({ onBack }) {
  const [exams, setExams] = useState([]);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [duration, setDuration] = useState("");
  const [marks, setMarks] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const getAdminHeaders = () => {
    const token = localStorage.getItem("examflow_admin_token");

    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  };

  // LOAD EXAMS FROM MONGODB
  const loadExams = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load exams.");
      }

      setExams(data.exams || []);
    } catch (err) {
      setError(err.message || "Server connection failed.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExams();
  }, []);

  const resetForm = () => {
    setTitle("");
    setSubject("");
    setDuration("");
    setMarks("");
    setEditId(null);
  };

  // ADD OR UPDATE EXAM
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !subject.trim() || !duration || !marks) {
      alert("Please fill all fields!");
      return;
    }

    if (Number(duration) < 1 || Number(marks) < 1) {
      alert("Duration and marks must be greater than zero!");
      return;
    }

    const token = localStorage.getItem("examflow_admin_token");

    if (!token) {
      alert("Admin login required. Please login again.");
      return;
    }

    const examData = {
      title: title.trim(),
      subject: subject.trim(),
      duration: Number(duration),
      marks: Number(marks),
    };

    try {
      setSaving(true);

      const url = editId
        ? `${API_URL}/${editId}`
        : API_URL;

      const response = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: getAdminHeaders(),
        body: JSON.stringify(
          editId
            ? examData
            : {
                ...examData,
                examId: Date.now(),
                color: "#4f46e5",
                questions: [],
                isActive: true,
              }
        ),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to save exam.");
      }

      alert(
        editId
          ? "Exam updated successfully!"
          : "New exam added successfully!"
      );

      resetForm();
      await loadExams();
    } catch (err) {
      alert(err.message || "Exam save failed!");
    } finally {
      setSaving(false);
    }
  };

  // EDIT EXAM
  const handleEdit = (exam) => {
    setEditId(exam._id);
    setTitle(exam.title || "");
    setSubject(exam.subject || "");
    setDuration(String(exam.duration || ""));
    setMarks(String(exam.marks || ""));

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // DELETE EXAM
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this exam?")) {
      return;
    }

    const token = localStorage.getItem("examflow_admin_token");

    if (!token) {
      alert("Admin login required. Please login again.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: getAdminHeaders(),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to delete exam.");
      }

      alert("Exam deleted successfully!");

      if (editId === id) {
        resetForm();
      }

      await loadExams();
    } catch (err) {
      alert(err.message || "Exam delete failed!");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <h1>Exam Management</h1>
          <p>Add, edit and manage examinations</p>
        </div>

        <button style={styles.backButton} onClick={onBack}>
          Back to Dashboard
        </button>
      </div>

      <div style={styles.formCard}>
        <h2>{editId ? "Update Exam" : "Add New Exam"}</h2>

        <form onSubmit={handleSubmit}>
          <label>Exam Name</label>
          <input
            style={styles.input}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter exam name"
          />

          <label>Subject Name</label>
          <input
            style={styles.input}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Enter subject name"
          />

          <label>Exam Duration (Minutes)</label>
          <input
            style={styles.input}
            type="number"
            min="1"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="Enter duration"
          />

          <label>Total Marks</label>
          <input
            style={styles.input}
            type="number"
            min="1"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
            placeholder="Enter total marks"
          />

          <div style={styles.actions}>
            <button
              type="submit"
              style={styles.saveButton}
              disabled={saving}
            >
              {saving
                ? "Please Wait..."
                : editId
                ? "Update Exam"
                : "Add Exam"}
            </button>

            {editId && (
              <button
                type="button"
                style={styles.cancelButton}
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div style={styles.tableCard}>
        <div style={styles.tableHeader}>
          <h2>All Exams ({exams.length})</h2>

          <button
            style={styles.refreshButton}
            onClick={loadExams}
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <p>Loading exams...</p>
        ) : error ? (
          <p style={{ color: "red" }}>{error}</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.cell}>Exam Name</th>
                  <th style={styles.cell}>Subject</th>
                  <th style={styles.cell}>Duration</th>
                  <th style={styles.cell}>Total Marks</th>
                  <th style={styles.cell}>Actions</th>
                </tr>
              </thead>

              <tbody>
                {exams.map((exam) => (
                  <tr key={exam._id}>
                    <td style={styles.cell}>{exam.title}</td>
                    <td style={styles.cell}>{exam.subject}</td>
                    <td style={styles.cell}>{exam.duration} min</td>
                    <td style={styles.cell}>{exam.marks}</td>

                    <td style={styles.cell}>
                      <button
                        style={styles.editButton}
                        onClick={() => handleEdit(exam)}
                      >
                        Edit
                      </button>

                      <button
                        style={styles.deleteButton}
                        onClick={() => handleDelete(exam._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && !error && exams.length === 0 && (
          <p>No exams available.</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: "30px",
    background: "#f1f5f9",
    fontFamily: "Arial, sans-serif",
    color: "#1e293b",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
    marginBottom: "25px",
  },

  backButton: {
    padding: "12px 18px",
    background: "#475569",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  formCard: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    maxWidth: "600px",
    marginBottom: "25px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.06)",
  },

  tableCard: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.06)",
  },

  tableHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "10px",
  },

  refreshButton: {
    padding: "9px 16px",
    background: "#0f766e",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  input: {
    display: "block",
    width: "100%",
    padding: "12px",
    marginTop: "7px",
    marginBottom: "15px",
    border: "1px solid #cbd5e1",
    borderRadius: "7px",
    boxSizing: "border-box",
  },

  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "15px",
  },

  saveButton: {
    padding: "12px 22px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
  },

  cancelButton: {
    padding: "12px 22px",
    background: "#64748b",
    color: "white",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "left",
  },

  cell: {
    padding: "12px",
    borderBottom: "1px solid #e2e8f0",
  },

  editButton: {
    padding: "7px 12px",
    marginRight: "6px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  deleteButton: {
    padding: "7px 12px",
    background: "#dc2626",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default ExamManagement;
