import React from "react";
import ThreatTable from "../components/ThreatTable";

export default function Threats() {
  return (
    <div className="dashboard-container" style={{ paddingBottom: "48px" }}>
      <div className="page-header">
        <span className="page-badge">ThreatLens Engine</span>
        <h1 className="page-title">Threat Intelligence</h1>
        <p className="page-subtitle">
          Centralized view of all detected security threats across uploaded log files.
        </p>
      </div>

      <ThreatTable />
    </div>
  );
}
