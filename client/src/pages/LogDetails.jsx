import React from "react";
import { useParams } from "react-router-dom";

import LogFileDetails from "../components/LogFileDetails";
import ThreatList from "../components/ThreatList";

export default function LogDetails() {

    const { logFileId } = useParams();
    return (
        <div className="dashboard-container" style={{ paddingBottom: "48px" }}>
            <div className="page-header">
                <span className="page-badge">ThreatLens Engine</span>
                <h1 className="page-title">Threat Analysis</h1>
                <p className="page-subtitle">
                    Detailed security events detected inside the selected log file.
                </p>
            </div>
            <LogFileDetails logFileId={logFileId} />
            <hr />
            <ThreatList logFileId={logFileId} />

        </div>
    );

}
