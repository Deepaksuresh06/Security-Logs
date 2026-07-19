import React from "react";
import { useParams } from "react-router-dom";

import LogFileDetails from "../components/LogFileDetails";
import ThreatList from "../components/ThreatList";

export default function LogDetails() {

    const { logFileId } = useParams();
    return (
        <div>
            <h1>Log Details</h1>
            <LogFileDetails logFileId={logFileId} />
            <hr />
            <ThreatList logFileId={logFileId} />

        </div>
    );

}