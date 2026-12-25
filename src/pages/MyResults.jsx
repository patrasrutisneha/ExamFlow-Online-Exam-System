
function MyResults({ results = [], onBack }) {
  const totalExams = results.length;

  const totalObtained = results.reduce(
    (sum, result) =>
      sum + Number(result.obtainedMarks ?? result.score ?? 0),
    0
  );

  const totalPossible = results.reduce(
    (sum, result) =>
      sum + Number(
        result.totalMarks ?? result.total ?? result.totalQuestions ?? 0
      ),
    0
  );

  const averagePercentage =
    totalPossible > 0
      ? Math.round((totalObtained / totalPossible) * 100)
      : 0;

  const passedExams = results.filter((result) => {
    const total = Number(
      result.totalMarks ?? result.total ?? result.totalQuestions ?? 0
    );
    const score = Number(result.obtainedMarks ?? result.score ?? 0);
    const percentage = Number(
      result.percentage ?? (total > 0 ? (score / total) * 100 : 0)
    );
    return percentage >= 50;
  }).length;

  return (
    <div style={pageStyle}>
      <div style={headerStyle}>
        <h1 style={{ color: "#4338ca", margin: 0 }}>ExamFlow</h1>
        <button onClick={onBack} style={buttonStyle}>
          ← Back to Dashboard
        </button>
      </div>

      <div style={{ textAlign: "center", marginTop: "35px" }}>
        <h2 style={{ color: "#1e293b", fontSize: "28px" }}>
          My Results
        </h2>
        <p style={{ color: "#475569", marginTop: "10px" }}>
          Check your examination performance here.
        </p>
      </div>

      <div style={cardsContainer}>
        <div style={{ ...cardStyle, background: "linear-gradient(135deg,#2563eb,#1e40af)" }}>
          <h3>Total Exams</h3>
          <h1>{totalExams}</h1>
        </div>

        <div style={{ ...cardStyle, background: "linear-gradient(135deg,#9333ea,#6b21a8)" }}>
          <h3>Total Marks Obtained</h3>
          <h1>{totalObtained}</h1>
          <p>Out of {totalPossible} marks</p>
        </div>

        <div style={{ ...cardStyle, background: "linear-gradient(135deg,#0891b2,#155e75)" }}>
          <h3>Average Percentage</h3>
          <h1>{averagePercentage}%</h1>
        </div>

        <div style={{ ...cardStyle, background: "linear-gradient(135deg,#059669,#065f46)" }}>
          <h3>Passed Exams</h3>
          <h1>{passedExams}</h1>
        </div>
      </div>

      <div style={tableCardStyle}>
        <h3 style={{ color: "#1e293b", textAlign: "center" }}>
          Examination History
        </h3>

        {totalExams === 0 ? (
          <p style={{ color: "#475569", textAlign: "center", marginTop: "20px" }}>
            No exam results available yet. Please attend an exam first.
          </p>
        ) : (
          <table style={tableStyle}>
            <thead>
              <tr>
                {["Exam Name", "Obtained Marks", "Total Marks", "Percentage", "Status"].map((heading) => (
                  <th key={heading} style={headerCellStyle}>{heading}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {results.map((result, index) => {
                const score = Number(result.obtainedMarks ?? result.score ?? 0);
                const total = Number(
                  result.totalMarks ?? result.total ?? result.totalQuestions ?? 0
                );
                const percentage = Number(
                  result.percentage ?? (total > 0 ? (score / total) * 100 : 0)
                );
                const passed = percentage >= 50;

                return (
                  <tr key={result.id || index}>
                    <td style={cellStyle}>{result.examName || "Not Available"}</td>
                    <td style={cellStyle}>{score}</td>
                    <td style={cellStyle}>{total}</td>
                    <td style={cellStyle}>{percentage.toFixed(0)}%</td>
                    <td style={{ ...cellStyle, color: passed ? "#15803d" : "#dc2626", fontWeight: "bold" }}>
                      {passed ? "PASS" : "FAIL"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background: "#ffffff",
  padding: "30px",
  fontFamily: "Arial, sans-serif",
  color: "#1e293b"
};

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "15px"
};

const buttonStyle = {
  padding: "12px 20px",
  background: "#4338ca",
  color: "#ffffff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold"
};

const cardsContainer = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "20px",
  marginTop: "30px"
};

const cardStyle = {
  padding: "25px",
  borderRadius: "14px",
  color: "#ffffff",
  textAlign: "center",
  boxShadow: "0 6px 16px rgba(0,0,0,0.15)"
};

const tableCardStyle = {
  background: "#ffffff",
  padding: "25px",
  borderRadius: "12px",
  marginTop: "30px",
  overflowX: "auto",
  border: "1px solid #e2e8f0",
  boxShadow: "0 5px 15px rgba(0,0,0,0.08)"
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: "20px",
  minWidth: "650px"
};

const headerCellStyle = {
  padding: "14px",
  background: "#1e40af",
  color: "#ffffff",
  border: "1px solid #cbd5e1",
  textAlign: "center"
};

const cellStyle = {
  padding: "14px",
  border: "1px solid #e2e8f0",
  color: "#1e293b",
  background: "#ffffff",
  textAlign: "center"
};

export default MyResults;
