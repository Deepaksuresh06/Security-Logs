import React, { useEffect, useState } from "react";
import { getLogById } from "../api/api";

export default function LogFileDetails({ logFileId }) {

    const [log, setLog] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchLog() {
            try {
                const response = await getLogById(logFileId);
                setLog(response.data.uploadedFile);
            } 
            catch (err) {
                console.error(err);
            } 
            finally {
                setLoading(false);
            }
        }
        fetchLog();
    }, [logFileId]);

    if (loading) return <p>Loading...</p>;
    if (!log) return <p>Log File Not Found</p>;

    return (
        <div className="cyber-card">
            <h2 style={{ marginBottom: "1.25rem" }}>Log Information</h2>
            <div className="info-grid">
                <div className="info-item">
                    <span className="info-label">Filename</span>
                    <span className="info-value">{log.originalName}</span>
                </div>
                <div className="info-item">
                    <span className="info-label">Status</span>
                    <span className="info-value">{log.status}</span>
                </div>
                <div className="info-item">
                    <span className="info-label">File Size</span>
                    <span className="info-value">{log.fileSize} bytes</span>
                </div>
                <div className="info-item">
                    <span className="info-label">Uploaded At</span>
                    <span className="info-value">
                        {new Date(log.createdAt).toLocaleString()}
                    </span>
                </div>
            </div>
        </div>
    );

}
