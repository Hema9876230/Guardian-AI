import { useState } from "react";
import api from "../services/api";
import "../styles/JobMatch.css";

export default function JobMatch() {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    setError("");

    if (!resume) {
      setError("Please upload your resume.");
      return;
    }
    if (!jobDescription.trim()) {
      setError("Please enter a job description.");
      return;
    }

    const formData = new FormData();
    formData.append("file", resume);
    formData.append("job_description", jobDescription);

    try {
      setLoading(true);
      const res = await api.post("/job-match/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setAnalysis(res.data.analysis);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze resume. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="jm-page">
      <div className="jm-container">
        <div className="page-heading">
          <h1>Resume vs Job Description Match</h1>
          <p>Upload your resume and paste the job description to check your ATS compatibility.</p>
        </div>

        <div className="jm-card">
          {error && <div className="inline-message inline-message--error">{error}</div>}

          <div className="form-group">
            <label>Resume (PDF)</label>
            <label className="file-drop">
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setResume(e.target.files[0])}
                hidden
              />
              <span className="file-drop-icon">📄</span>
              <span className="file-drop-text">
                {resume ? resume.name : "Click to upload your resume"}
              </span>
            </label>
          </div>

          <div className="form-group">
            <label htmlFor="jobDescription">Job Description</label>
            <textarea
              id="jobDescription"
              rows="12"
              placeholder="Paste the job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
          </div>

          <button className="btn btn-primary" onClick={handleAnalyze} disabled={loading}>
            {loading ? "Analyzing..." : "Analyze Match"}
          </button>
        </div>

        {analysis && (
          <div className="jm-card jm-result">
            <span className="section-label">Analysis Result</span>
            <pre className="jm-result-text">{analysis}</pre>
          </div>
        )}
      </div>
    </div>
  );
}