import React, { useEffect, useState } from "react";
import { getAllThreats } from "../api/api";
import { AlertTriangle, ShieldCheck, ShieldAlert, Cpu, Calendar, Globe, Info } from "lucide-react";

export default function ThreatTable() {
  const [threats, setThreats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchThreats() {
      try {
        const response = await getAllThreats();
        setThreats(response.data.threats);
      } 
      catch (err) {
        console.error(err);
        setError("Failed to fetch threats database.");
      } 
      finally {
        setLoading(false);
      }
    }
    fetchThreats();
  }, []);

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
        <p>Loading threat assessment tables...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="stats-state-container error-state">
        <ShieldAlert size={40} className="text-red" />
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="btn-cyber-outline" style={{ marginTop: "1rem" }}>
          Re-fetch Alerts
        </button>
      </div>
    );
  }

  if (threats.length === 0) {
    return (
      <div className="stats-state-container cyber-card">
        <ShieldCheck size={40} className="text-emerald" />
        <h3>Zero Threats Detected</h3>
        <p>Your systems are currently secure. No unauthorized logs match threat indexes.</p>
      </div>
    );
  }

  return (
    <div className="cyber-card" style={{ padding: "0 0 1rem 0", overflow: "hidden" }}>
      <div className="table-header-panel">
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <ShieldAlert className="text-red pulse-icon" size={18} />
          <h2>Threat Intelligence Database</h2>
        </div>
        <span className="badge badge-high">{threats.length} Critical Events</span>
      </div>
      <div className="table-container" style={{ border: "none", borderRadius: "0" }}>
        <table className="cyber-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Severity</th>
              <th><div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}><Globe size={12} /> IP Address</div></th>
              <th><div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}><Info size={12} /> Incident Description</div></th>
              <th><div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}><Calendar size={12} /> Detected At</div></th>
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
                <td>{new Date(threat.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}