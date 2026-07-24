import { useState, useEffect, useCallback, useRef } from "react";
import { getLogById } from "../api/api";
import {
  Loader2,
  CheckCircle2,
  AlertCircle,
  ShieldAlert,
  X,
} from "lucide-react";

export default function ProcessingModal({
  logFileId,
  onCompleted,
  onClose,
}) {
  const [status, setStatus] = useState("pending");
  const [error, setError] = useState(false);

  const intervalRef = useRef(null);

  const pollStatus = useCallback(async () => {
    if (!logFileId) return false;

    try {
      const response = await getLogById(logFileId);

      console.log("Polling Response:", response.data);

      // ✅ Correct path
      const backendStatus = response?.data?.uploadedFile?.status;

      console.log("Backend Status:", backendStatus);

      switch (backendStatus) {
        case "pending":
          setStatus("pending");
          break;

        case "processing":
          setStatus("processing");
          break;

        case "completed":
          setStatus("completed");
          return true;

        default:
          console.warn("Unknown status:", backendStatus);
      }

      setError(false);
    } catch (err) {
      console.error("Polling Error:", err);
      setError(true);
    }

    return false;
  }, [logFileId]);

  useEffect(() => {
    if (!logFileId) return;

    const startPolling = async () => {
      const stop = await pollStatus();

      if (stop) return;

      intervalRef.current = setInterval(async () => {
        const shouldStop = await pollStatus();

        if (shouldStop) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      }, 2000);
    };

    startPolling();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [logFileId, pollStatus]);

  if (!logFileId) return null;

  const stages = [
    {
      key: "pending",
      label: "Queued",
      description: "Waiting in queue...",
    },
    {
      key: "processing",
      label: "Processing",
      description: "Parsing logs & detecting threats...",
    },
    {
      key: "completed",
      label: "Completed",
      description: "Threat analysis finished",
    },
  ];

  const getStageStatus = (key) => {
    const order = ["pending", "processing", "completed"];

    const current = order.indexOf(status);
    const stage = order.indexOf(key);

    if (stage < current) return "completed";
    if (stage === current) return "active";

    return "inactive";
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card cyber-card">

        <button
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="modal-header">
          <ShieldAlert
            size={30}
            className="modal-header-icon"
          />

          <div>
            <h2 className="modal-title">
              Processing Security Logs
            </h2>

            <p className="modal-subtitle">
              ThreatLens is analysing your uploaded log file.
            </p>
          </div>
        </div>

        {/* Pipeline */}
        {!error && status !== "completed" && (
          <div className="pipeline-container">

            {stages.map((stage) => {
              const stageStatus = getStageStatus(stage.key);

              return (
                <div
                  key={stage.key}
                  className={`pipeline-stage pipeline-${stageStatus}`}
                >
                  <div className="stage-indicator-wrapper">

                    {stageStatus === "completed" ? (
                      <CheckCircle2
                        size={22}
                        className="stage-icon-completed"
                      />
                    ) : stageStatus === "active" ? (
                      <Loader2
                        size={22}
                        className="stage-icon-spinner"
                      />
                    ) : (
                      <div className="stage-dot-inactive" />
                    )}

                  </div>

                  <div className="stage-info">

                    <div className="stage-label">
                      {stage.label}
                    </div>

                    {stageStatus === "active" && (
                      <div className="stage-status-text">
                        {stage.description}
                      </div>
                    )}

                  </div>

                  {stageStatus === "active" && (
                    <div className="stage-active-glow" />
                  )}
                </div>
              );
            })}

          </div>
        )}

        {/* Error */}
        {error && (
          <div className="modal-error-state">

            <AlertCircle
              size={48}
              className="modal-error-icon"
            />

            <p className="modal-error-text">
              Unable to fetch processing status.
            </p>

            <button
              className="btn-cyber"
              onClick={pollStatus}
            >
              Retry
            </button>

          </div>
        )}

        {/* Completed */}
        {status === "completed" && !error && (
          <div className="modal-completed-state">

            <div className="modal-success-icon-wrapper">
              <CheckCircle2
                size={54}
                className="modal-success-icon"
              />
            </div>

            <h3 className="modal-completed-title">
              ✓ Analysis Completed
            </h3>

            <button
              className="btn-cyber modal-action-btn"
              onClick={() => onCompleted(logFileId)}
            >
              View Threat Analysis
            </button>

          </div>
        )}

        {/* Warning */}
        <div className="modal-warning">

          <AlertCircle
            size={15}
            className="modal-warning-icon"
          />

          <span>
            Large log files may take a few minutes.
            Please do not close this window or navigate away
            until processing finishes.
          </span>

        </div>

      </div>
    </div>
  );
}