import { useState } from "react";
import api from "../services/api";
import { exportToPDF } from "../utils/pdfExport";
import "../styles/CoverLetter.css";

export default function CoverLetter() {
  const [resume, setResume] = useState(null);
  const [company, setCompany] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const generateCoverLetter = async () => {
    setError("");

    if (!resume) {
      setError("Please upload your resume.");
      return;
    }
    if (!company.trim()) {
      setError("Please enter the company name.");
      return;
    }
    if (!jobTitle.trim()) {
      setError("Please enter the job title.");
      return;
    }

    const formData = new FormData();
    formData.append("file", resume);
    formData.append("company", company);
    formData.append("job_title", jobTitle);

    try {
      setLoading(true);
      const res = await api.post("/cover-letter/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setCoverLetter(res.data.cover_letter);
    } catch (err) {
      console.error(err);
      setError("Failed to generate cover letter. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(coverLetter);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Copy failed. Please try selecting the text manually.");
    }
  };

  return (
    <div className="cl-page">
      <div className="cl-container">
        <div className="page-heading">
          <h1>AI Cover Letter Generator</h1>
          <p>Upload your resume and we'll draft a tailored cover letter in seconds.</p>
        </div>

        <div className="cl-card">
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

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="company">Company Name</label>
              <input
                id="company"
                type="text"
                placeholder="e.g. Acme Inc."
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="jobTitle">Job Title</label>
              <input
                id="jobTitle"
                type="text"
                placeholder="e.g. Product Designer"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
              />
            </div>
          </div>

          <button
            className="btn btn-primary"
            onClick={generateCoverLetter}
            disabled={loading}
          >
            {loading ? "Generating..." : "Generate Cover Letter"}
          </button>
        </div>

        {coverLetter && (
          <div className="cl-card cl-result">
            <div className="cl-result-header">
              <h2>Generated Cover Letter</h2>
              <div className="cl-result-actions">
                <button className="btn btn-secondary" onClick={copyToClipboard}>
                  {copied ? "Copied" : "Copy"}
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => exportToPDF("Cover Letter", coverLetter)}
                >
                  Download PDF
                </button>
              </div>
            </div>

            <pre className="cl-result-text">{coverLetter}</pre>
          </div>
        )}
      </div>
    </div>
  );
}