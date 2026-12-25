
import { useState, useEffect } from "react";

function ExamPage({ exam, onBack, onSubmit }) {
  const examTitle =
    typeof exam === "string"
      ? exam
      : exam?.title || exam?.name || exam?.examName || "UPSC Civil Services";

  // Questions come from MongoDB
  const selectedQuestions = Array.isArray(exam?.questions)
    ? exam.questions
    : [];

  const questions = selectedQuestions.map((item, index) => ({
    id: index + 1,
    question: item.question,
    options: item.options,
    answer: item.options.indexOf(item.correctAnswer),
  }));

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);

  // Timer
  useEffect(() => {
    if (submitted || questions.length === 0) return;

    const timer = setInterval(() => {
      setTimeLeft((previousTime) => {
        if (previousTime <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }

        return previousTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [submitted]);

  // Timer format
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  // Select answer
  const handleAnswer = (optionIndex) => {
    if (submitted) return;

    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [currentQuestion]: optionIndex,
    }));
  };

  // Submit exam
  const handleSubmit = () => {
    if (submitted || questions.length === 0) return;

    let correct = 0;

    questions.forEach((question, index) => {
      if (answers[index] === question.answer) {
        correct++;
      }
    });

    const wrong = Object.keys(answers).length - correct;
    const unanswered = questions.length - Object.keys(answers).length;
    const percentage = Math.round((correct / questions.length) * 100);

    const finalResult = {
      examName: examTitle,
      totalQuestions: questions.length,
      totalMarks: questions.length,
      obtainedMarks: correct,
      correctAnswers: correct,
      wrongAnswers: wrong,
      unanswered: unanswered,
      percentage: percentage,
      status: percentage >= 40 ? "PASS" : "FAIL",
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
    };

    setResult(finalResult);
    setSubmitted(true);

    if (onSubmit) {
      onSubmit(finalResult);
    }
  };

  const answeredCount = Object.keys(answers).length;
  const current = questions[currentQuestion];

  // Result screen
  if (submitted && result) {
    return (
      <div style={styles.page}>
        <div style={styles.resultCard}>
          <h1 style={styles.resultHeading}>Exam Completed!</h1>

          <h2 style={styles.examName}>{examTitle}</h2>

          <div
            style={{
              ...styles.status,
              background: result.status === "PASS" ? "#dcfce7" : "#fee2e2",
              color: result.status === "PASS" ? "#15803d" : "#dc2626",
            }}
          >
            {result.status}
          </div>

          <h1 style={styles.score}>
            {result.obtainedMarks} / {result.totalMarks}
          </h1>

          <p style={styles.percentage}>
            Your Percentage: {result.percentage}%
          </p>

          <div style={styles.resultGrid}>
            <div style={styles.resultBox}>
              <h2 style={{ color: "#16a34a" }}>
                {result.correctAnswers}
              </h2>
              <p>Correct Answers</p>
            </div>

            <div style={styles.resultBox}>
              <h2 style={{ color: "#dc2626" }}>
                {result.wrongAnswers}
              </h2>
              <p>Wrong Answers</p>
            </div>

            <div style={styles.resultBox}>
              <h2 style={{ color: "#64748b" }}>
                {result.unanswered}
              </h2>
              <p>Not Answered</p>
            </div>
          </div>

          <p style={styles.dateText}>
            Date: {result.date}
          </p>

          <p style={styles.dateText}>
            Time: {result.time}
          </p>

          <button style={styles.backButton} onClick={onBack}>
            Back to Exams
          </button>
        </div>
      </div>
    );
  }

  // No questions available
  if (questions.length === 0) {
    return (
      <div style={styles.page}>
        <div style={styles.resultCard}>
          <h1 style={styles.resultHeading}>
            Questions Not Available
          </h1>

          <h2 style={styles.examName}>{examTitle}</h2>

          <p style={styles.dateText}>
            Questions for this exam have not been added yet.
            Please try another exam or come back later.
          </p>

          <button style={styles.backButton} onClick={onBack}>
            Back to Exams
          </button>
        </div>
      </div>
    );
  }

  // Exam screen
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <div>
            <h2 style={styles.heading}>ExamFlow</h2>
            <p style={styles.examTitle}>{examTitle}</p>
          </div>

          <div
            style={{
              ...styles.timer,
              color: timeLeft <= 60 ? "#dc2626" : "#1e293b",
            }}
          >
            ⏱ {formatTime(timeLeft)}
          </div>
        </div>

        <div style={styles.infoBar}>
          <span>Total Questions: {questions.length}</span>
          <span>Marks: {questions.length}</span>
          <span>Answered: {answeredCount}</span>
        </div>

        <div style={styles.progressBackground}>
          <div
            style={{
              ...styles.progressFill,
              width: `${(answeredCount / questions.length) * 100}%`,
            }}
          />
        </div>

        <div style={styles.examLayout}>
          <div style={styles.questionCard}>
            <div style={styles.questionTop}>
              <h3>
                Question {currentQuestion + 1} of {questions.length}
              </h3>

              <span style={styles.marks}>1 Mark</span>
            </div>

            <h2 style={styles.questionText}>
              {current.question}
            </h2>

            <div style={styles.options}>
              {current.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  style={{
                    ...styles.option,
                    background:
                      answers[currentQuestion] === index
                        ? "#e0e7ff"
                        : "#ffffff",
                    border:
                      answers[currentQuestion] === index
                        ? "2px solid #4f46e5"
                        : "1px solid #cbd5e1",
                  }}
                >
                  <span style={styles.optionLetter}>
                    {String.fromCharCode(65 + index)}.
                  </span>
                  {option}
                </button>
              ))}
            </div>

            <div style={styles.navigation}>
              <button
                style={styles.previousButton}
                disabled={currentQuestion === 0}
                onClick={() =>
                  setCurrentQuestion((previous) => previous - 1)
                }
              >
                Previous
              </button>

              {currentQuestion < questions.length - 1 ? (
                <button
                  style={styles.nextButton}
                  onClick={() =>
                    setCurrentQuestion((previous) => previous + 1)
                  }
                >
                  Next
                </button>
              ) : (
                <button
                  style={styles.submitButton}
                  onClick={handleSubmit}
                >
                  Submit Exam
                </button>
              )}
            </div>
          </div>

          <div style={styles.navigatorCard}>
            <h3>Question Navigator</h3>

            <div style={styles.numberGrid}>
              {questions.map((question, index) => (
                <button
                  key={question.id}
                  onClick={() => setCurrentQuestion(index)}
                  style={{
                    ...styles.numberButton,
                    background:
                      currentQuestion === index
                        ? "#4f46e5"
                        : answers[index] !== undefined
                        ? "#16a34a"
                        : "#e2e8f0",
                    color:
                      currentQuestion === index ||
                      answers[index] !== undefined
                        ? "#ffffff"
                        : "#334155",
                  }}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            <div style={styles.legend}>
              <p>
                <span style={{ ...styles.dot, background: "#16a34a" }} />
                Answered
              </p>

              <p>
                <span style={{ ...styles.dot, background: "#e2e8f0" }} />
                Not Answered
              </p>

              <p>
                <span style={{ ...styles.dot, background: "#4f46e5" }} />
                Current Question
              </p>
            </div>

            <button
              style={styles.finalSubmit}
              onClick={handleSubmit}
            >
              Submit Exam
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f1f5f9",
    padding: "25px",
    fontFamily: "Arial, sans-serif",
  },

  container: {
    maxWidth: "1200px",
    margin: "auto",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#ffffff",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "15px",
    gap: "15px",
  },

  heading: {
    margin: 0,
    color: "#4f46e5",
    fontSize: "28px",
  },

  examTitle: {
    margin: "6px 0 0",
    color: "#475569",
  },

  timer: {
    fontSize: "24px",
    fontWeight: "bold",
    background: "#e0e7ff",
    padding: "12px 18px",
    borderRadius: "8px",
  },

  infoBar: {
    display: "flex",
    justifyContent: "space-around",
    flexWrap: "wrap",
    gap: "10px",
    background: "#ffffff",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "12px",
    fontWeight: "bold",
    color: "#334155",
  },

  progressBackground: {
    height: "8px",
    background: "#cbd5e1",
    borderRadius: "10px",
    marginBottom: "20px",
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    background: "#16a34a",
    transition: "width 0.3s",
  },

  examLayout: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) 280px",
    gap: "20px",
    alignItems: "start",
  },

  questionCard: {
    background: "#ffffff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  },

  questionTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
    color: "#334155",
  },

  marks: {
    background: "#dcfce7",
    color: "#15803d",
    padding: "7px 12px",
    borderRadius: "20px",
    fontWeight: "bold",
  },

  questionText: {
    fontSize: "21px",
    lineHeight: "1.6",
    margin: "25px 0",
    color: "#0f172a",
  },

  options: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  option: {
    width: "100%",
    padding: "15px",
    borderRadius: "8px",
    textAlign: "left",
    fontSize: "16px",
    cursor: "pointer",
    color: "#1e293b",
  },

  optionLetter: {
    fontWeight: "bold",
    marginRight: "10px",
  },

  navigation: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    marginTop: "30px",
  },

  previousButton: {
    padding: "12px 22px",
    border: "none",
    borderRadius: "8px",
    background: "#64748b",
    color: "#ffffff",
    cursor: "pointer",
  },

  nextButton: {
    padding: "12px 28px",
    border: "none",
    borderRadius: "8px",
    background: "#4f46e5",
    color: "#ffffff",
    cursor: "pointer",
  },

  submitButton: {
    padding: "12px 28px",
    border: "none",
    borderRadius: "8px",
    background: "#16a34a",
    color: "#ffffff",
    cursor: "pointer",
  },

  navigatorCard: {
    background: "#ffffff",
    padding: "20px",
    borderRadius: "12px",
  },

  numberGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(5, 1fr)",
    gap: "9px",
    marginTop: "20px",
  },

  numberButton: {
    height: "38px",
    border: "none",
    borderRadius: "6px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  legend: {
    marginTop: "20px",
    fontSize: "13px",
    color: "#475569",
  },

  dot: {
    display: "inline-block",
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    marginRight: "8px",
  },

  finalSubmit: {
    width: "100%",
    padding: "13px",
    background: "#16a34a",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "15px",
  },

  resultCard: {
    maxWidth: "650px",
    margin: "30px auto",
    background: "#ffffff",
    padding: "30px",
    borderRadius: "15px",
    textAlign: "center",
  },

  resultHeading: {
    color: "#4f46e5",
  },

  examName: {
    color: "#334155",
  },

  status: {
    display: "inline-block",
    padding: "10px 30px",
    borderRadius: "25px",
    fontWeight: "bold",
    margin: "15px",
  },

  score: {
    fontSize: "45px",
    color: "#4f46e5",
    margin: "15px 0 5px",
  },

  percentage: {
    fontSize: "20px",
    fontWeight: "bold",
  },

  resultGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "12px",
    margin: "25px 0",
  },

  resultBox: {
    background: "#f1f5f9",
    padding: "15px 5px",
    borderRadius: "10px",
  },

  dateText: {
    color: "#64748b",
  },

  backButton: {
    marginTop: "20px",
    padding: "13px 25px",
    background: "#4f46e5",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default ExamPage;
