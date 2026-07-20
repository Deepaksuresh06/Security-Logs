import React, { useEffect, useState } from "react";
import { getAllLogs } from "../api/api";
import { useNavigate } from "react-router-dom";
import { FileText, Eye, AlertCircle, Calendar, Hash } from "lucide-react";

export default function UploadTable() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchLogs() {
      try {
        const response = await getAllLogs();
        setLogs(response.data.uploadedFiles);
      } 
      catch (err) {
        console.error(err);
        setError("Failed to load upload history.");
      } 
      finally {
        setLoading(false);
      }
    }
    fetchLogs();
  }, []);

  const getStatusBadgeClass = (status) => {
    switch (status?.toLowerCase()) {
      case "completed": return "badge-completed";
      case "processing": return "badge-processing";
      case "pending": return "badge-pending";
      case "error": return "badge-error";
      default: return "badge-pending";
    }
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return "0 Bytes";
    const k = 1024;
    const sizes = ["B", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  if (loading) {
    return (
      <div className="stats-state-container">
        <LoaderSpinner />
        <p>Retrieving transaction logs history...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="stats-state-container error-state">
        <AlertCircle size={40} className="text-red" />
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="btn-cyber-outline" style={{ marginTop: "1rem" }}>
          Re-query History
        </button>
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <div className="stats-state-container cyber-card">
        <FileText size={40} className="text-muted" />
        <h3>No Upload Logs Found</h3>
        <p>Get started by uploading your first security log file.</p>
        <button onClick={() => navigate("/upload-logs")} className="btn-cyber" style={{ marginTop: "1rem" }}>
          Upload Now
        </button>
      </div>
    );
  }

  return (
    <div className="cyber-card" style={{ padding: "0 0 1rem 0", overflow: "hidden" }}>
      <div className="table-header-panel" style={{ padding: "1.5rem 1.75rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <FileText className="text-cyan" size={18} />
          <h2>Log Archive</h2>
        </div>
        <span className="detail-tag" style={{ padding: "0.25rem 0.875rem", borderRadius: "var(--radius-round, 999px)" }}>{logs.length} Logs</span>
      </div>
      <div className="table-container" style={{ border: "none", borderRadius: "0" }}>
        <table className="cyber-table">
          <thead>
            <tr>
              <th><div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}><FileText size={12} /> Filename</div></th>
              <th>Status</th>
              <th>File Size</th>
              <th><div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}><Calendar size={12} /> Uploaded At</div></th>
              <th style={{ textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log._id}>
                <td>
                  <span className="log-filename" title={log.originalName}>
                    {log.originalName}
                  </span>
                </td>
                <td>
                  <span className={`badge ${getStatusBadgeClass(log.status)}`}>
                    <span className={`status-indicator-dot ${log.status}`} />
                    {log.status}
                  </span>
                </td>
                <td>{formatFileSize(log.fileSize)}</td>
                <td>
                  <div className="uploaded-at-date">
                    {new Date(log.createdAt).toLocaleDateString("en-US", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                  <div className="uploaded-at-time">
                    {new Date(log.createdAt).toLocaleTimeString("en-US", {
                      hour: "numeric",
                      minute: "2-digit",
                      hour12: true,
                    })}
                  </div>
                </td>
                <td style={{ textAlign: "right" }}>
                  <button
                    className="btn-cyber-outline btn-table-action"
                    onClick={() => navigate(`/logs/${log._id}`)}
                  >
                    <Eye size={15} />
                    <span>Inspect</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function LoaderSpinner() {
  return (
    <div className="telemetry-loader">
      <div className="loader-ring"></div>
      <div className="loader-inner-dot"></div>
    </div>
  );
}