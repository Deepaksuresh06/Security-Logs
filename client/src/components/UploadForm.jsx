import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { uploadLog } from "../api/api";
import { UploadCloud, FileText, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import ProcessingModal from "./ProcessingModal";

export default function UploadForm() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState(""); // "info", "success", "error"
  const [processingLogFileId, setProcessingLogFileId] = useState(null);

  const inputRef = useRef();


  const handleFile = (selectedFile) => {
    if (!selectedFile) return;

    const extension = selectedFile.name.split(".").pop().toLowerCase();

    if (extension !== "txt" && extension !== "log") {
      setStatus("Only .txt and .log files are allowed.");
      setStatusType("error");
      return;
    }

    setFile(selectedFile);
    setStatus("");
    setStatusType("info");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    handleFile(droppedFile);
  };

  const formatBytes = (bytes, decimals = 2) => {
    if (!bytes) return "0 Bytes";
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
  };

  const handleUpload = async () => {
    if (!file) {
      setStatus("Please select a file.");
      setStatusType("error");
      return;
    }

    try {
      setStatus("Uploading...");
      setStatusType("loading");

      const formData = new FormData();
      formData.append("logFile", file);

      const response = await uploadLog(formData);
      const logFileId = response?.data?.logFileId;

      if (!logFileId) {
        setStatus("Upload succeeded but no logFileId was returned by the server.");
        setStatusType("error");
        return;
      }

      setStatus("Log uploaded successfully.");
      setStatusType("success");
      setFile(null);

      setProcessingLogFileId(logFileId);
    } catch (err) {
      console.error(err);
      setStatus("Upload failed. Make sure the server is healthy.");
      setStatusType("error");
    }
  };

  return (
    <div className="upload-container cyber-card">
      <div
        className={`dropzone ${dragging ? "dragging" : ""} ${file ? "has-file" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".txt,.log"
          hidden
          onChange={(e) => handleFile(e.target.files[0])}
        />

        <div className="dropzone-content">
          <UploadCloud className="upload-icon" size={48} />
          <h3>Drag & Drop Log file here</h3>
          <p className="dropzone-sub">Accepts syslog, server logs, or .txt/.log plain text formats</p>
          <span className="btn-browse">Browse Disk</span>
        </div>
      </div>

      {file && (
        <div className="selected-file-panel">
          <div className="file-info-header">
            <FileText className="text-cyan" size={24} />
            <div className="file-meta">
              <span className="file-name">{file.name}</span>
              <span className="file-size">{formatBytes(file.size)}</span>
            </div>
          </div>
          <button className="btn-remove" onClick={() => setFile(null)}>Clear</button>
        </div>
      )}

      {status && (
        <div className={`status-feedback status-${statusType}`}>
          {statusType === "loading" && <Loader2 className="status-logo animate-spin" size={18} />}
          {statusType === "success" && <CheckCircle2 className="status-logo text-emerald" size={18} />}
          {statusType === "error" && <AlertCircle className="status-logo text-red" size={18} />}
          <span className="status-message">{status}</span>
        </div>
      )}

      <div className="upload-actions">
        <button 
          className="btn-cyber" 
          onClick={handleUpload}
          disabled={!file || statusType === "loading"}
        >
          {statusType === "loading" ? "Uploading..." : "Inject Log File"}
        </button>
      </div>

      {processingLogFileId && (
        <ProcessingModal
          logFileId={processingLogFileId}
          onCompleted={(id) => navigate(`/logs/${id}`)}
          onClose={() => setProcessingLogFileId(null)}
        />
      )}
    </div>
  );
}
