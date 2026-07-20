import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Shield, LayoutDashboard, UploadCloud, History, AlertTriangle } from "lucide-react";

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="navbar-container">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <div className="brand-icon-wrapper">
            <Shield className="brand-icon" size={20} />
            <span className="brand-dot"></span>
          </div>
          <span className="brand-text">SECURE<span className="text-highlight">LOGS</span></span>
          <span className="brand-badge">TEL-V1</span>
        </Link>

        <ul className="navbar-nav">
          <li>
            <Link to="/" className={`nav-link ${isActive("/") ? "active" : ""}`}>
              <LayoutDashboard size={16} />
              <span>Dashboard</span>
            </Link>
          </li>
          <li>
            <Link to="/upload-logs" className={`nav-link ${isActive("/upload-logs") ? "active" : ""}`}>
              <UploadCloud size={16} />
              <span>Upload Logs</span>
            </Link>
          </li>
          <li>
            <Link to="/upload-history" className={`nav-link ${isActive("/upload-history") ? "active" : ""}`}>
              <History size={16} />
              <span>Upload History</span>
            </Link>
          </li>
          <li>
            <Link to="/threats" className={`nav-link ${isActive("/threats") ? "active" : ""}`}>
              <AlertTriangle size={16} />
              <span>Threats</span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
