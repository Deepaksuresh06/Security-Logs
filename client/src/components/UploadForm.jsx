import React, { useState, useRef } from "react";
import { uploadLog } from "../api/api";

export default function UploadForm() {

    const [file, setFile] = useState(null);
    const [dragging, setDragging] = useState(false);
    const [status, setStatus] = useState("");

    const inputRef = useRef();

    const handleFile = (selectedFile) => {
        if (!selectedFile) return;

        const extension = selectedFile.name.split(".").pop().toLowerCase();

        if (extension !== "txt" && extension !== "log") {
            setStatus("Only .txt and .log files are allowed.");
            return;
        }

        setFile(selectedFile);
        setStatus("");
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragging(false);

        const droppedFile = e.dataTransfer.files[0];
        handleFile(droppedFile);
    };

    const handleUpload = async () => {

        if (!file) {
            setStatus("Please select a file.");
            return;
        }

        try {

            setStatus("Uploading...");

            const formData = new FormData();
            formData.append("file", file);

            await uploadLog(formData);

            setStatus("Upload Successful!");

            setFile(null);

        } catch (err) {

            console.error(err);
            setStatus("Upload Failed.");

        }

    };

    return (
        <div>

            <div
                onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                onClick={() => inputRef.current.click()}
                style={{
                    border: "2px dashed gray",
                    padding: "50px",
                    textAlign: "center",
                    cursor: "pointer",
                    background: dragging ? "#f2f2f2" : "white"
                }}
            >

                <h3>📂 Drag & Drop Log File Here</h3>

                <p>or Click to Browse</p>

                <input
                    ref={inputRef}
                    type="file"
                    accept=".txt,.log"
                    hidden
                    onChange={(e) => handleFile(e.target.files[0])}
                />

            </div>

            <br />

            {file && (
                <p>
                    <strong>Selected File:</strong> {file.name}
                </p>
            )}

            <button onClick={handleUpload}>
                Upload
            </button>

            <br /><br />

            <p>{status}</p>

        </div>
    );

}