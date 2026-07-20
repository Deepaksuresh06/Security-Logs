import React, { useEffect, useState } from "react";
import { getDashboardStats } from "../api/api";
import { 
  ShieldAlert, 
  Activity, 
  UploadCloud, 
  FileCode, 
  ShieldCheck, 
  Database,
  TrendingUp
} from "lucide-react";
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  Legend, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid 
} from "recharts";

export default function DashboardStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchStats() {
      try {
        const response = await getDashboardStats();
        setStats(response.data.stats);
      } 
      catch (err) {
        console.error(err);
        setError("Failed to fetch dashboard statistics.");
      } 
      finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="stats-state-container">
        <Activity className="loading-spinner text-cyan" size={40} />
        <p>Loading security dashboard analytics...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="stats-state-container error-state">
        <ShieldAlert size={40} className="text-red" />
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="btn-cyber-outline" style={{ marginTop: "1rem" }}>
          Retry Fetch
        </button>
      </div>
    );
  }

  const severityData = [
    { name: "High", value: stats.highThreats, color: "var(--cyber-red)" },
    { name: "Medium", value: stats.mediumThreats, color: "var(--cyber-yellow)" },
    { name: "Low", value: stats.lowThreats, color: "var(--cyber-blue)" },
  ].filter(item => item.value > 0);

  const typeData = [
    { name: "Brute Force", count: stats.bruteForce, color: "var(--cyber-cyan)" },
    { name: "Error Spike", count: stats.errorSpike, color: "var(--cyber-purple)" },
    { name: "Suspicious Access", count: stats.suspiciousAccess, color: "var(--cyber-yellow)" },
  ];

  const hasThreats = stats.totalThreats > 0;

  return (
    <div className="dashboard-stats-wrapper">
      {/* 4 Metric Cards Grid */}
      <div className="grid-cols-4">
        <div className="cyber-card metric-card">
          <div className="metric-header">
            <span className="metric-title">Total Uploaded Logs</span>
            <UploadCloud className="metric-icon text-blue" size={20} />
          </div>
          <div className="metric-body">
            <span className="metric-value">{stats.totalUploads}</span>
            <span className="metric-sub">Files Stored</span>
          </div>
        </div>

        <div className="cyber-card metric-card">
          <div className="metric-header">
            <span className="metric-title">Total Logs Parsed</span>
            <Database className="metric-icon text-cyan" size={20} />
          </div>
          <div className="metric-body">
            <span className="metric-value">{stats.totalParsedLogs}</span>
            <span className="metric-sub">Entries Analyzed</span>
          </div>
        </div>

        <div className="cyber-card metric-card highlight-danger">
          <div className="metric-header">
            <span className="metric-title">Identified Threats</span>
            {hasThreats ? (
              <ShieldAlert className="metric-icon text-red pulse-icon" size={20} />
            ) : (
              <ShieldCheck className="metric-icon text-emerald" size={20} />
            )}
          </div>
          <div className="metric-body">
            <span className={`metric-value ${hasThreats ? "text-red" : "text-emerald"}`}>
              {stats.totalThreats}
            </span>
            <span className="metric-sub">Active Alerts</span>
          </div>
        </div>

        <div className="cyber-card metric-card">
          <div className="metric-header">
            <span className="metric-title">Unique Suspicious IPs</span>
            <Activity className="metric-icon text-yellow" size={20} />
          </div>
          <div className="metric-body">
            <span className="metric-value">{stats.uniqueSuspiciousIPs}</span>
            <span className="metric-sub">Danger Endpoints</span>
          </div>
        </div>
      </div>

      {/* Visual Analytics Section */}
      <div className="grid-cols-2">
        {/* Severity Chart Card */}
        <div className="cyber-card chart-card">
          <div className="chart-header">
            <h2>Severity Level Distribution</h2>
            <span className="detail-tag">RISK SPREAD</span>
          </div>
          <div className="chart-content">
            {hasThreats ? (
              <div style={{ width: "100%", height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={severityData}
                      cx="50%"
                      cy="45%"
                      innerRadius={60}
                      outerRadius={85}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {severityData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        background: "rgba(11, 15, 25, 0.9)", 
                        border: "1px solid var(--border-color)", 
                        color: "#fff",
                        borderRadius: "8px",
                        fontFamily: "var(--font-sans)"
                      }} 
                    />
                    <Legend 
                      verticalAlign="bottom" 
                      height={36} 
                      iconType="circle"
                      formatter={(value, entry) => (
                        <span style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>{value}</span>
                      )}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="empty-chart-state">
                <ShieldCheck size={36} className="text-emerald" />
                <p>No threats detected. All systems clear.</p>
              </div>
            )}
          </div>
        </div>

        {/* Threat Type Chart Card */}
        <div className="cyber-card chart-card">
          <div className="chart-header">
            <h2>Threat Trigger Types</h2>
            <span className="detail-tag">ATTACK SIGNATURES</span>
          </div>
          <div className="chart-content">
            {hasThreats ? (
              <div style={{ width: "100%", height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={typeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" vertical={false} />
                    <XAxis 
                      dataKey="name" 
                      stroke="var(--text-muted)" 
                      fontSize={11}
                      tickLine={false}
                    />
                    <YAxis 
                      stroke="var(--text-muted)" 
                      fontSize={11}
                      tickLine={false}
                      allowDecimals={false}
                    />
                    <Tooltip
                      cursor={{ fill: "rgba(255, 255, 255, 0.03)" }}
                      contentStyle={{ 
                        background: "rgba(11, 15, 25, 0.9)", 
                        border: "1px solid var(--border-color)", 
                        color: "#fff",
                        borderRadius: "8px",
                        fontFamily: "var(--font-sans)"
                      }} 
                    />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]} maxBarSize={45}>
                      {typeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="empty-chart-state">
                <ShieldCheck size={36} className="text-emerald" />
                <p>No threat profiles loaded.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}