
import { useState, useEffect } from "react";

function AvailableExams({ onBack, onStartExam }) {
  const [search, setSearch] = useState("");
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load exams from MongoDB Backend
  useEffect(() => {
    const fetchExams = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/exams");

        if (!response.ok) {
          throw new Error("Failed to load exams");
        }

        const data = await response.json();

        if (data.success) {
          const formattedExams = data.exams.map((exam) => ({
            ...exam,
            id: exam.examId,
            duration: `${exam.duration} Minutes`
          }));

          setExams(formattedExams);
        } else {
          setError("Unable to load exams.");
        }
      } catch (err) {
        console.error("Exam Loading Error:", err);
        setError("Backend connection failed. Please start the server.");
      } finally {
        setLoading(false);
      }
    };

    fetchExams();
  }, []);

  const filteredExams = exams.filter((exam) =>
    exam.title.toLowerCase().includes(search.toLowerCase()) ||
    exam.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f1f5f9",
      padding: "30px"
    }}>
      <h1 style={{ color: "#4338ca" }}>ExamFlow</h1>

      <button onClick={onBack} style={{
        marginTop: "20px",
        padding: "10px 20px",
        background: "#4338ca",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer"
      }}>
        ← Back to Dashboard
      </button>

      <h2 style={{ marginTop: "30px", color: "#1e293b" }}>
        Government Job Exams
      </h2>

      <p style={{ color: "#64748b", marginTop: "8px" }}>
        Prepare for Indian Government Job Competitive Examinations.
      </p>

      <input
        type="text"
        placeholder="Search Government Exams..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          maxWidth: "400px",
          padding: "13px",
          marginTop: "22px",
          border: "1px solid #cbd5e1",
          borderRadius: "8px",
          fontSize: "15px"
        }}
      />

      {loading ? (
        <p style={{ marginTop: "25px", color: "#4338ca" }}>
          Loading Government Exams...
        </p>
      ) : error ? (
        <p style={{ marginTop: "25px", color: "#dc2626" }}>
          {error}
        </p>
      ) : (
        <>
          <p style={{ marginTop: "20px", color: "#475569" }}>
            Showing {filteredExams.length} of {exams.length} Exams
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "20px",
            marginTop: "20px"
          }}>
            {filteredExams.map((exam) => (
              <div key={exam._id} style={{
                background: "white",
                padding: "22px",
                borderRadius: "14px",
                borderTop: `5px solid ${exam.color}`,
                boxShadow: "0 3px 12px rgba(0,0,0,0.07)"
              }}>
                <h3 style={{ color: "#1e293b" }}>
                  {exam.examId}. {exam.title}
                </h3>

                <p style={{ color: "#64748b", marginTop: "10px" }}>
                  {exam.subject}
                </p>

                <p style={{ marginTop: "15px" }}>
                  ⏱️ {exam.duration}
                </p>

                <p style={{ marginTop: "8px" }}>
                  📝 {exam.marks} Marks
                </p>

                <button
                  onClick={() => onStartExam(exam)}
                  style={{
                    width: "100%",
                    marginTop: "18px",
                    padding: "12px",
                    background: exam.color,
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer"
                  }}
                >
                  Start Exam
                </button>
              </div>
            ))}
          </div>

          {filteredExams.length === 0 && (
            <p style={{ marginTop: "25px", color: "#dc2626" }}>
              No exams found!
            </p>
          )}
        </>
      )}
    </div>
  );
}

export default AvailableExams;
