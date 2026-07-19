import React, { useEffect, useState } from "react";
import { getAllLogs } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function UploadTable() {

  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchLogs() {
      try {
        const response = await getAllLogs();
        setLogs(response.data.uploadedFiles);
      } 
      catch (err) {
        console.error(err);
        setError("Failed to load upload history.");
      } 
      finally {
        setLoading(false);
      }
    }
    fetchLogs();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (logs.length === 0)
    return <p>No uploaded log files found.</p>;

  return (
    <table border="1" cellPadding="8">
      <thead>
        <tr>
          <th>Filename</th>
          <th>Status</th>
          <th>Uploaded At</th>
          <th>View</th>
        </tr>
      </thead>
      <tbody>
        {logs.map((log) => (
          <tr key={log._id}>
            <td>{log.originalName}</td>
            <td>{log.status}</td>
            <td>
              {new Date(log.createdAt).toLocaleString()}
            </td>
            <td>
              <button
                onClick={() =>
                  navigate(`/logs/${log._id}`)
                }
              >
                View
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

}