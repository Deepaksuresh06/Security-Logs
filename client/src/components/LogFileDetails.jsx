import React, { useEffect, useState } from "react";
import { getLogById } from "../services/api";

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
        <div>
            <h2>Log Information</h2>
            
            <p>Filename : {log.originalName}</p>
            <p>Status : {log.status}</p>
            <p>File Size : {log.fileSize} bytes</p>

            <p>
                Uploaded At :
                {" "}
                {new Date(log.createdAt).toLocaleString()}
            </p>

        </div>

    );

}