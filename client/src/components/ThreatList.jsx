import React, { useEffect, useState } from "react";
import { getThreatsByLog } from "../api/api";
import { AlertTriangle, ShieldCheck, ShieldAlert, Cpu, Globe, Info } from "lucide-react";

export default function ThreatList({ logFileId }) {
  const [threats, setThreats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchThreats() {
      try {
        const response = await getThreatsByLog(logFileId);
        setThreats(response.data.threats);
      }
      catch (err) {
        console.error(err);
      } 
      finally {
        setLoading(false);
      }
    }
    fetchThreats();
  }, [logFileId]);

  const getSeverityBadgeClass = (severity) => {
    switch (severity?.toLowerCase()) {
      case "high": return "badge-high";
      case "medium": return "badge-medium";
      case "low": return "badge-low";
      default: return "badge-low";
    }
  };

  if (loading) {
    return (
      <div className="stats-state-container">
        <div className="telemetry-loader">
          <div className="loader-ring"></div>
        </div>
        <p>Analyzing file for threat signatures...</p>
      </div>
    );
  }

  if (threats.length === 0) {
    return (
      <div className="stats-state-container cyber-card">
        <ShieldCheck size={40} className="text-emerald" />
        <h3>No File-Level Threats Detected</h3>
        <p>This individual log file contains zero threat signature matches.</p>
      </div>
    );
  }

  return (
    <div className="cyber-card" style={{ padding: "0 0 1rem 0", overflow: "hidden" }}>
      <div className="table-header-panel">
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <ShieldAlert className="text-red pulse-icon" size={18} />
          <h2>Threats Detected In Log File</h2>
        </div>
        <span className="badge badge-high">{threats.length} Matches Found</span>
      </div>
      <div className="table-container" style={{ border: "none", borderRadius: "0" }}>
        <table className="cyber-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Severity</th>
              <th><div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}><Globe size={12} /> IP Address</div></th>
              <th><div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}><Info size={12} /> Description</div></th>
            </tr>
          </thead>
          <tbody>
            {threats.map((threat) => (
              <tr key={threat._id}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Cpu size={14} className={threat.severity?.toLowerCase() === "high" ? "text-red" : "text-yellow"} />
                    <strong>{threat.type}</strong>
                  </div>
                </td>
                <td>
                  <span className={`badge ${getSeverityBadgeClass(threat.severity)}`}>
                    {threat.severity}
                  </span>
                </td>
                <td>
                  <code className="ip-address-badge">{threat.ipAddress}</code>
                </td>
                <td>
                  <span className="threat-desc-text" title={threat.description}>
                    {threat.description}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}