import { useEffect, useState } from "react";
import api from "../services/api";
import { exportToPDF } from "../utils/pdfExport";
import "../styles/ReportHistory.css";

export default function ReportHistory() {
  const [reports, setReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    setError("");
    try {
      setLoading(true);
      const res = await api.get("/reports");
      setReports(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load reports. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const deleteReport = async (id) => {
    if (!window.confirm("Delete this report? This cannot be undone.")) return;

    setDeletingId(id);
    try {
      await api.delete(`/reports/${id}`);
      setReports((prev) => prev.filter((r) => r.id !== id));
      if (selectedReport?.id === id) {
        setSelectedReport(null);
      }
    } catch (err) {
      console.error(err);
      alert("Delete failed. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="rh-page">
      <div className="rh-container">
        <div className="page-heading">
          <h1>Report History</h1>
          <p>View, download, and manage your AI-generated reports.</p>
        </div>

        {error && <div className="inline-message inline-message--error">{error}</div>}

        {loading ? (
          <div className="state-message">Loading reports...</div>
        ) : reports.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📂</div>
            <h3>No reports found</h3>
            <p>Generate a Resume Analysis, Cover Letter, or Career Roadmap first.</p>
          </div>
        ) : (
          <div className="rh-layout">
            {/* List */}
            <div className="rh-list">
              {reports.map((report) => (
                <button
                  key={report.id}
                  onClick={() => setSelectedReport(report)}
                  className={`rh-list-item ${
                    selectedReport?.id === report.id ? "rh-list-item--active" : ""
                  }`}
                >
                  <h3>{report.title}</h3>
                  <span className="rh-type-badge">{report.report_type}</span>
                  <small>{new Date(report.created_at).toLocaleString()}</small>
                </button>
              ))}
            </div>

            {/* Detail */}
            <div className="rh-detail">
              {selectedReport ? (
                <div className="rh-card">
                  <div className="rh-detail-header">
                    <div>
                      <h2>{selectedReport.title}</h2>
                      <div className="rh-meta">
                        <span>{selectedReport.report_type}</span>
                        <span className="rh-meta-dot">•</span>
                        <span>{new Date(selectedReport.created_at).toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="rh-detail-actions">
                      <button
                        className="btn btn-secondary"
                        onClick={() => exportToPDF(selectedReport.title, selectedReport.content)}
                      >
                        Download PDF
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => deleteReport(selectedReport.id)}
                        disabled={deletingId === selectedReport.id}
                      >
                        {deletingId === selectedReport.id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </div>

                  <pre className="rh-content">{selectedReport.content}</pre>
                </div>
              ) : (
                <div className="rh-placeholder">
                  <div className="empty-icon">📄</div>
                  <h3>Select a report</h3>
                  <p>Choose a report from the list to view its details.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}