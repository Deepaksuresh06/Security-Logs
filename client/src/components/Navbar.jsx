import React from "react";

export default function Navbar() {
  return (
    <nav style={{ borderBottom: "1px solid #ddd", padding: "8px 12px" }}>
      <div style={{ display: "flex", alignItems: "center" }}>
        <div style={{ fontWeight: 700 }}>Threat Detector</div>

        <ul
          style={{
            listStyle: "none",
            margin: 0,
            padding: 0,
            display: "flex",
            gap: "16px",
            alignItems: "center",
            marginLeft: "auto",
          }}
        >
          <li>
            <a href="/">Dashboard</a>
          </li>
          <li>
            <a href="/upload-logs">Upload Logs</a>
          </li>
          <li>
            <a href="/upload-history">Upload History</a>
          </li>
          <li>
            <a href="/threats">Threats</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}


