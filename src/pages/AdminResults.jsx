
import { useState, useEffect } from "react";

const API_URL = "http://localhost:5000/api/results";

function AdminResults({ onBack }) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState("");

  const getAdminHeaders = () => {
    const token = localStorage.getItem("examflow_admin_token");

    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  };

  // LOAD RESULTS - ADMIN TOKEN REQUIRED
  const loadResults = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("examflow_admin_token");

      if (!token) {
        throw new Error("Admin login required. Please login again.");
      }

      const response = await fetch(API_URL, {
        method: "GET",
        headers: getAdminHeaders(),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Could not load results.");
      }

      setResults(Array.isArray(data.results) ? data.results : []);

    } catch (err) {
      console.log("Admin results loading error:", err);
      setError(err.message || "Unable to load results.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadResults();
  }, []);

  const getPercentage = (result) => {
    if (result.percentage !== undefined) {
      return Number(result.percentage);
    }

    return result.total
      ? (Number(result.score) / Number(result.total)) * 100
      : 0;
  };

  const getExamDate = (result) =>
    result.examDate || result.date || "Not Available";

  const getExamTime = (result) =>
    result.examTime || result.time || "Not Available";

  // SEARCH RESULTS
  const filteredResults = results.filter((result) => {
    const searchText = search.toLowerCase().trim();

    return (
      (result.studentName || "").toLowerCase().includes(searchText) ||
      (result.studentRoll || "").toLowerCase().includes(searchText) ||
      (result.studentEmail || "").toLowerCase().includes(searchText) ||
      (result.examName || "").toLowerCase().includes(searchText)
    );
  });

  // DELETE RESULT - ADMIN TOKEN REQUIRED
  const handleDelete = async (id) => {
    if (!id) {
      alert("Result ID not found.");
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student result?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: getAdminHeaders(),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Delete failed.");
      }

      setResults((previous) =>
        previous.filter((result) => result._id !== id)
      );

      alert("Student result deleted successfully!");

    } catch (err) {
      console.log("Delete result error:", err);
      alert(err.message || "Unable to delete result.");
    } finally {
      setDeletingId("");
    }
  };

  // DOWNLOAD / PRINT PDF
  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <div className="admin-results-page">
      <style>{`
        .admin-results-page {
          min-height: 100vh;
          padding: 30px;
          background: #ffffff !important;
          color: #111827;
          font-family: Arial, sans-serif;
        }

        .results-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
          margin-bottom: 25px;
          padding: 22px;
          background: #ffffff;
          border-bottom: 2px solid #e5e7eb;
        }

        .results-header h2 {
          color: #111827;
          margin: 0;
        }

        .results-buttons {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .results-buttons button {
          padding: 11px 18px;
          border: none;
          border-radius: 7px;
          cursor: pointer;
          color: white;
          font-weight: bold;
        }

        .back-btn { background: #374151; }
        .pdf-btn { background: #2563eb; }
        .refresh-btn { background: #059669; }

        .search-container {
          margin-bottom: 20px;
        }

        .search-input {
          width: 100%;
          max-width: 450px;
          padding: 13px 15px;
          border: 1px solid #9ca3af;
          border-radius: 8px;
          font-size: 15px;
          color: #111827 !important;
          background: #ffffff !important;
          outline: none;
        }

        .search-input:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 2px #bfdbfe;
        }

        .result-count {
          margin: 12px 0;
          color: #374151;
          font-weight: bold;
        }

        .results-table-container {
          overflow-x: auto;
          background: #ffffff !important;
          padding: 20px;
          border: 1px solid #d1d5db;
          border-radius: 12px;
          box-shadow: 0 3px 12px rgba(0,0,0,0.06);
        }

        .results-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 1200px;
          background: #ffffff !important;
        }

        .results-table th,
        .results-table td {
          padding: 14px 10px;
          border: 1px solid #d1d5db;
          text-align: center;
          font-size: 13px;
          color: #111827;
        }

        .results-table th {
          background: #1d4ed8 !important;
          color: #ffffff !important;
          font-weight: bold;
        }

        .results-table tbody tr {
          background: #ffffff !important;
        }

        .results-table tbody tr:nth-child(even) {
          background: #f8fafc !important;
        }

        .pass {
          color: #15803d !important;
          font-weight: bold;
        }

        .fail {
          color: #dc2626 !important;
          font-weight: bold;
        }

        .delete-btn {
          background: #dc2626;
          color: white;
          border: none;
          border-radius: 6px;
          padding: 8px 12px;
          cursor: pointer;
          font-weight: bold;
        }

        .delete-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .no-results {
          text-align: center;
          padding: 30px;
          color: #111827;
          background: #ffffff;
        }

        .loading-message,
        .error-message {
          text-align: center;
          padding: 30px;
          font-size: 16px;
        }

        .error-message { color: #dc2626; }

        @media print {
          .admin-results-page {
            background: #ffffff !important;
            padding: 5px;
          }

          .print-hidden { display: none !important; }

          .results-table-container {
            padding: 0;
            overflow: visible;
            box-shadow: none;
          }

          .results-table { min-width: 100%; }

          .results-table th,
          .results-table td {
            font-size: 9px;
            padding: 7px 4px;
          }
        }

        @media (max-width: 700px) {
          .admin-results-page { padding: 12px; }
          .results-header { padding: 12px; }
        }
      `}</style>

      <div className="results-header">
        <h2>Student Examination Results</h2>

        <div className="results-buttons print-hidden">
          <button className="back-btn" onClick={onBack}>
            Back
          </button>

          <button className="refresh-btn" onClick={loadResults}>
            Refresh
          </button>

          <button className="pdf-btn" onClick={handleDownloadPDF}>
            Download Result as PDF
          </button>
        </div>
      </div>

      <div className="search-container print-hidden">
        <input
          className="search-input"
          type="text"
          placeholder="Search by student name, roll number, email or exam name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <p className="result-count">
          Showing {filteredResults.length} of {results.length} results
        </p>
      </div>

      <div className="results-table-container">
        {loading ? (
          <div className="loading-message">
            Loading student results from MongoDB...
          </div>
        ) : error ? (
          <div className="error-message">
            <h3>{error}</h3>
            <button className="pdf-btn" onClick={loadResults}>
              Try Again
            </button>
          </div>
        ) : filteredResults.length === 0 ? (
          <div className="no-results">
            <h3>No Results Found</h3>
            <p>Try another student name, roll number or exam name.</p>
          </div>
        ) : (
          <table className="results-table">
            <thead>
              <tr>
                <th>Sl. No.</th>
                <th>Student Name</th>
                <th>Roll Number</th>
                <th>Email</th>
                <th>Course</th>
                <th>Exam Name</th>
                <th>Exam Date</th>
                <th>Exam Time</th>
                <th>Obtained</th>
                <th>Total</th>
                <th>Percentage</th>
                <th>Status</th>
                <th className="print-hidden">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredResults.map((result, index) => {
                const percentage = getPercentage(result);
                const passed = percentage >= 40;

                return (
                  <tr key={result._id || index}>
                    <td>{index + 1}</td>
                    <td>{result.studentName || "Not Available"}</td>
                    <td>{result.studentRoll || "Not Available"}</td>
                    <td>{result.studentEmail || "Not Available"}</td>
                    <td>{result.studentCourse || "Not Available"}</td>
                    <td>{result.examName || "Not Available"}</td>
                    <td>{getExamDate(result)}</td>
                    <td>{getExamTime(result)}</td>
                    <td>{result.score ?? 0}</td>
                    <td>{result.total ?? 0}</td>
                    <td>{percentage.toFixed(2)}%</td>
                    <td className={passed ? "pass" : "fail"}>
                      {passed ? "PASS" : "FAIL"}
                    </td>

                    <td className="print-hidden">
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(result._id)}
                        disabled={deletingId === result._id}
                      >
                        {deletingId === result._id
                          ? "Deleting..."
                          : "Delete"}
                      </button>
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

export default AdminResults;
