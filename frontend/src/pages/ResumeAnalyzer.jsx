import { useState } from "react";
import api from "../services/api";
import { exportToPDF } from "../utils/pdfExport";
import "../styles/ResumeAnalyzer.css";

export default function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const uploadResume = async () => {
    setError("");
    setSuccess("");

    if (!file) {
      setError("Please select a PDF file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      // Step 1: Analyze Resume
      const res = await api.post("/resume/analyze", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const analysis = res.data.analysis;

      setResult(analysis);

      // Step 2: Save report to history
      await api.post("/reports", {
        report_type: "Resume Analysis",
        title: file.name,
        content: analysis,
      });

      setSuccess("✅ Resume analyzed and saved to Report History.");
    } catch (err) {
      console.error(err);

      if (err.response?.data?.detail) {
        setError(err.response.data.detail);
      } else {
        setError("Resume analysis failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ra-page">
      <div className="ra-container">
        <div className="page-heading">
          <h1>AI Resume Analyzer</h1>
          <p>
            Upload your resume and receive an AI-powered analysis with
            strengths, weaknesses, ATS score, and improvement suggestions.
          </p>
        </div>

        <div className="ra-card">

          {error && (
            <div className="inline-message inline-message--error">
              {error}
            </div>
          )}

          {success && (
            <div className="inline-message inline-message--success">
              {success}
            </div>
          )}

          <div className="form-group">
            <label>Resume (PDF)</label>

            <label className="file-drop">
              <input
                type="file"
                accept=".pdf"
                hidden
                onChange={(e) => setFile(e.target.files[0])}
              />

              <span className="file-drop-icon">📄</span>

              <span className="file-drop-text">
                {file ? file.name : "Click to upload your resume"}
              </span>
            </label>
          </div>

          <button
            className="btn btn-primary"
            onClick={uploadResume}
            disabled={loading}
          >
            {loading ? "Analyzing..." : "Analyze Resume"}
          </button>
        </div>

        {result && (
          <div className="ra-card ra-result">

            <div className="ra-result-header">
              <h2>Analysis Result</h2>

              <button
                className="btn btn-secondary"
                onClick={() =>
                  exportToPDF("Resume Analysis Report", result)
                }
              >
                📥 Download PDF
              </button>
            </div>

            <pre className="ra-result-text">
              {result}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}