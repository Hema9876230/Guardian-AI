import { useState } from "react";
import api from "../services/api";
import "../styles/Interview.css";

const ROLES = [
  "Java Developer",
  "Backend Developer",
  "Frontend Developer",
  "React Developer",
  "Python Developer",
  "SQL Developer",
];

export default function Interview() {
  const [role, setRole] = useState("Java Developer");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isStarting, setIsStarting] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const startInterview = async () => {
    setError("");
    setIsStarting(true);
    try {
      const res = await api.post("/interview/question", {
        role,
        question: "",
        answer: "",
      });

      setQuestion(res.data.question);
      setAnswer("");
      setFeedback("");
    } catch (err) {
      console.error(err);
      setError("Failed to start interview. Please try again.");
    } finally {
      setIsStarting(false);
    }
  };

  const submitAnswer = async () => {
    setError("");

    if (!answer.trim()) {
      setError("Please enter your answer before submitting.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await api.post("/interview/evaluate", {
        role,
        question,
        answer,
      });

      setFeedback(res.data.feedback);
    } catch (err) {
      console.error(err);
      setError("Evaluation failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="interview-page">
      <div className="interview-container">
        <div className="page-heading">
          <h1>AI Mock Interview</h1>
          <p>Practice role-specific questions and get instant feedback.</p>
        </div>

        {error && <div className="inline-message inline-message--error">{error}</div>}

        {/* Setup */}
        <div className="interview-card">
          <div className="form-group">
            <label htmlFor="role">Select Role</label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <button
            className="btn btn-primary"
            onClick={startInterview}
            disabled={isStarting}
          >
            {isStarting ? "Loading..." : question ? "Get New Question" : "Start Interview"}
          </button>
        </div>

        {/* Question + answer */}
        {question && (
          <div className="interview-card">
            <span className="section-label">Question</span>
            <div className="question-box">{question}</div>

            <div className="form-group" style={{ marginTop: 16 }}>
              <label htmlFor="answer">Your Answer</label>
              <textarea
                id="answer"
                rows="8"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your answer..."
              />
            </div>

            <button
              className="btn btn-primary"
              onClick={submitAnswer}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Evaluating..." : "Submit Answer"}
            </button>
          </div>
        )}

        {/* Feedback */}
        {feedback && (
          <div className="interview-card feedback-card">
            <span className="section-label">AI Feedback</span>
            <pre className="feedback-text">{feedback}</pre>
          </div>
        )}
      </div>
    </div>
  );
}