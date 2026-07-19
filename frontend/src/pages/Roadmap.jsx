import { useState } from "react";
import api from "../services/api";
import { exportToPDF } from "../utils/pdfExport";
import "../styles/Roadmap.css";

const LEVELS = ["Beginner", "Intermediate", "Advanced"];
const DURATIONS = ["1 Month", "3 Months", "6 Months", "9 Months", "12 Months"];

export default function Roadmap() {
  const [role, setRole] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [duration, setDuration] = useState("3 Months");
  const [roadmap, setRoadmap] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const generateRoadmap = async () => {
    setError("");

    if (!role.trim()) {
      setError("Please enter your target role.");
      return;
    }

    try {
      setLoading(true);
      const res = await api.post("/roadmap/", { role, level, duration });
      setRoadmap(res.data.roadmap);
    } catch (err) {
      console.error(err);
      setError("Failed to generate roadmap. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyRoadmap = async () => {
    try {
      await navigator.clipboard.writeText(roadmap);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error(err);
      setError("Copy failed. Please try selecting the text manually.");
    }
  };

  return (
    <div className="rm-page">
      <div className="rm-container">
        <div className="page-heading">
          <h1>AI Career Roadmap</h1>
          <p>Generate a personalized roadmap to achieve your dream software job.</p>
        </div>

        <div className="rm-card">
          {error && <div className="inline-message inline-message--error">{error}</div>}

          <div className="form-group">
            <label htmlFor="role">Target Role</label>
            <input
              id="role"
              type="text"
              placeholder="Example: Java Backend Developer"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="level">Current Skill Level</label>
              <select id="level" value={level} onChange={(e) => setLevel(e.target.value)}>
                {LEVELS.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="duration">Preparation Duration</label>
              <select id="duration" value={duration} onChange={(e) => setDuration(e.target.value)}>
                {DURATIONS.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>

          <button className="btn btn-primary" onClick={generateRoadmap} disabled={loading}>
            {loading ? "Generating..." : "Generate Roadmap"}
          </button>
        </div>

        {roadmap && (
          <div className="rm-card rm-result">
            <div className="rm-result-header">
              <h2>Your Career Roadmap</h2>
              <div className="rm-result-actions">
                <button className="btn btn-secondary" onClick={copyRoadmap}>
                  {copied ? "Copied" : "Copy"}
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => exportToPDF("Career Roadmap", roadmap)}
                >
                  Download PDF
                </button>
              </div>
            </div>

            <pre className="rm-result-text">{roadmap}</pre>
          </div>
        )}
      </div>
    </div>
  );
}