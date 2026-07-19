import React, { useState } from "react";
import { uploadLog } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function UploadForm() {

  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");

  const navigate = useNavigate();

  const handleUpload = async () => {

    if (!file) {
      setStatus("Please choose a file.");
      return;
    }

    try {

      setStatus("Uploading...");

      const formData = new FormData();
      formData.append("file", file);

      await uploadLog(formData);

      setStatus("Upload Successful.");

      setTimeout(() => {
        navigate("/upload-history");
      }, 1000);

    } catch (err) {

      console.error(err);
      setStatus("Upload Failed.");

    }

  };

  return (
    <div>

      <input
        type="file"
        accept=".txt,.log"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br />
      <br />

      {file && (
        <p>
          Selected File : {file.name}
        </p>
      )}

      <button onClick={handleUpload}>
        Upload
      </button>

      <br />
      <br />

      <p>{status}</p>

    </div>
  );

}
