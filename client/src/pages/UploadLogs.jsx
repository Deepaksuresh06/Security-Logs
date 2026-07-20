import React from "react";
import UploadForm from "../components/UploadForm";

export default function UploadLogs() {
  return (
    <div className="dashboard-container">
      <div className="page-header">
        <span className="page-badge">ThreatLens Engine</span>
        <h1 className="page-title">Upload Security Logs</h1>
        <p className="page-subtitle">
          Upload system, application, or server log files to automatically detect
          suspicious activities, attack patterns, and security threats.
        </p>
      </div>

      <UploadForm />
    </div>
  );
}
