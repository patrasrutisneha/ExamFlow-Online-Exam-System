
import { useState } from "react";
import "./App.css";
import StudentDashboard from "./pages/StudentDashboard_temp.jsx";
import AdminDashboard from "./pages/AdminDashboard_temp.jsx";

function App() {
  const [role, setRole] = useState("student");
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [currentStudent, setCurrentStudent] = useState(null);
  const [loading, setLoading] = useState(false);

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const enteredEmail = email.trim().toLowerCase();
    const enteredPassword = password;

    // ADMIN LOGIN THROUGH BACKEND
    if (role === "admin") {
      try {
        setLoading(true);

        const response = await fetch(
          "http://localhost:5000/api/admin/login",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: enteredEmail,
              password: enteredPassword,
            }),
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          setError(data.message || "Invalid Admin Email or Password!");
          return;
        }

        // Save Admin Token
        localStorage.setItem("examflow_admin_token", data.token);

        setCurrentStudent(null);
        setLoggedIn(true);
        setPassword("");
        setEmail("");

      } catch (error) {
        setError("Admin Server Connection Failed!");
      } finally {
        setLoading(false);
      }

      return;
    }

    // STUDENT LOGIN THROUGH MONGODB
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/students/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: enteredEmail,
            password: enteredPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(
          data.message || "Invalid Student Email or Password!"
        );
        return;
      }

      // Save Student Token
      localStorage.setItem("examflow_token", data.token);

      setCurrentStudent(data.student);
      setLoggedIn(true);
      setPassword("");
      setEmail("");

    } catch (error) {
      setError(
        "Server connection failed. Please start backend server."
      );
    } finally {
      setLoading(false);
    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("examflow_token");
    localStorage.removeItem("examflow_admin_token");

    setLoggedIn(false);
    setCurrentStudent(null);
    setEmail("");
    setPassword("");
    setError("");
    setRole("student");
  };

  // STUDENT DASHBOARD
  if (loggedIn && role === "student") {
    return (
      <StudentDashboard
        student={currentStudent}
        onLogout={handleLogout}
      />
    );
  }

  // ADMIN DASHBOARD
  if (loggedIn && role === "admin") {
    return (
      <AdminDashboard onLogout={handleLogout} />
    );
  }

  // LOGIN PAGE
  return (
    <div className="login-page">
      <div className="login-container">

        <div className="login-left">
          <div className="brand">
            <div className="brand-icon">📝</div>
            <h1>ExamFlow</h1>
          </div>

          <div className="welcome-content">
            <span className="welcome-tag">
              ONLINE EXAMINATION PORTAL
            </span>

            <h2>
              Your Learning Journey
              <br />
              Starts Here.
            </h2>

            <p>
              Learn, Practice and Test Your Knowledge.
              Manage your examinations and check your results
              with a simple and smart platform.
            </p>
          </div>

          <div className="login-illustration">
            <div className="illustration-card">
              <span>📚</span>
              <div>
                <strong>Smart Learning</strong>
                <small>Learn something new every day</small>
              </div>
            </div>

            <div className="illustration-card">
              <span>📊</span>
              <div>
                <strong>Track Your Progress</strong>
                <small>Check your exam performance</small>
              </div>
            </div>
          </div>

          <p className="left-footer">
            © 2026 ExamFlow. All rights reserved.
          </p>
        </div>

        <div className="login-right">
          <div className="login-heading">
            <span className="login-small">
              WELCOME BACK
            </span>

            <h2>Sign In</h2>

            <p>Please enter your details to continue.</p>
          </div>

          <form onSubmit={handleLogin}>
            <label>Login As</label>

            <select
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
                setError("");
                setPassword("");
              }}
            >
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && (
              <p
                style={{
                  color: "#dc2626",
                  fontSize: "13px",
                  marginBottom: "15px",
                }}
              >
                {error}
              </p>
            )}

            <button type="submit" disabled={loading}>
              {loading
                ? "Please Wait..."
                : "Login to Dashboard →"}
            </button>
          </form>

          <div className="login-bottom">
            <div className="security-icon">🔒</div>
            <p>Your information is safe and secure.</p>
          </div>

          <div className="system-name">
            Online Examination & Result Management System
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
