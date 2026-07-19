import React, { useEffect, useState } from "react";
import { getDashboardStats } from "../services/api";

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

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>Dashboard Statistics</h2>

      <p>Total Uploads: {stats.totalUploads}</p>
      <p>Total Parsed Logs: {stats.totalParsedLogs}</p>
      <p>Total Threats: {stats.totalThreats}</p>

      <hr />

      <p>High Threats: {stats.highThreats}</p>
      <p>Medium Threats: {stats.mediumThreats}</p>
      <p>Low Threats: {stats.lowThreats}</p>

      <hr />

      <p>Brute Force: {stats.bruteForce}</p>
      <p>Error Spike: {stats.errorSpike}</p>
      <p>Suspicious Access: {stats.suspiciousAccess}</p>

      <hr />

      <p>Unique Suspicious IPs: {stats.uniqueSuspiciousIPs}</p>
    </div>
  );
}