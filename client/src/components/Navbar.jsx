import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ borderBottom: "1px solid #ddd", padding: "8px 12px" }}>
      <div style={{ display: "flex", alignItems: "center" }}>
        <Link
          to="/"
          style={{
              fontWeight: 700,
              textDecoration: "none",
              color: "black"
          }}
        >
          Threat Detector
        </Link>

        <ul
          style={{
            listStyle: "none", margin: 0, padding: 0, display: "flex", gap: "16px", alignItems: "center", marginLeft: "auto",
          }}
        >
          <li> <Link to = "/">Dashboard</Link> </li>
          <li> <Link to="/upload-logs">Upload Logs</Link> </li>
          <li> <Link to="/upload-history">Upload History</Link> </li>
          <li> <Link to="/threats">Threats</Link> </li>
        </ul>
      </div>
    </nav>
  );
}


