import React, { useEffect, useState } from "react";
import { getThreatsByLog } from "../services/api";

export default function ThreatList({ logFileId }) {

    const [threats, setThreats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchThreats() {
            try {
                const response = await getThreatsByLog(logFileId);
                setThreats(response.data.threats);
            }
            catch (err) {
                console.error(err);
            } 
            finally {
                setLoading(false);
            }
        }
        fetchThreats();
    }, [logFileId]);

    if (loading) return <p>Loading Threats...</p>;
    if (threats.length === 0)
        return <p>No Threats Found.</p>;

    return (
        <div>
            <h2>Detected Threats</h2>

            <table border="1" cellPadding="8">
                <thead>
                    <tr>
                        <th>Type</th>
                        <th>Severity</th>
                        <th>IP Address</th>
                        <th>Description</th>
                    </tr>
                </thead>

                <tbody>
                    {threats.map((threat) => (
                        <tr key={threat._id}>
                            <td>{threat.type}</td>
                            <td>{threat.severity}</td>
                            <td>{threat.ipAddress}</td>
                            <td>{threat.description}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}