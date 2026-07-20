import React from "react";
import UploadTable from "../components/UploadTable";

export default function UploadHistory() {
  return (
    <div className="dashboard-container" style={{ paddingBottom: "48px" }}>
      <div className="page-header">
        <span className="page-badge">ThreatLens Archive</span>
        <h1 className="page-title">Upload History</h1>
        <p className="page-subtitle">
          Browse every uploaded log, monitor processing status, and inspect
          detailed threat analysis.
        </p>
      </div>

      <UploadTable />
    </div>
  );
}
