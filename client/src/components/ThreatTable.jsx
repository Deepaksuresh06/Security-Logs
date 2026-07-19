import React, { useEffect, useState } from "react";
import { getAllThreats } from "../api/api";

export default function ThreatTable() {

  const [threats, setThreats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    async function fetchThreats() {

      try {

        const response = await getAllThreats();
        setThreats(response.data.threats);

      } catch (err) {

        console.error(err);
        setError("Failed to fetch threats.");

      } finally {

        setLoading(false);

      }

    }

    fetchThreats();

  }, []);

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  if (threats.length === 0)
    return <p>No Threats Found.</p>;

  return (
    <table border="1" cellPadding="8">
      <thead>
        <tr>
          <th>Type</th>
          <th>Severity</th>
          <th>IP Address</th>
          <th>Description</th>
          <th>Detected At</th>
        </tr>
      </thead>

      <tbody>
        {threats.map((threat) => (
          <tr key={threat._id}>
            <td>{threat.type}</td>
            <td>{threat.severity}</td>
            <td>{threat.ipAddress}</td>
            <td>{threat.description}</td>
            <td>{new Date(threat.createdAt).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}