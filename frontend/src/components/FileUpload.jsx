// src/components/FileUpload.jsx
import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext";

const FileUpload = ({ classroomId }) => {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const { user } = useAuth();

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setStatus("Select a file");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);
    formData.append("senderId", user._id);
    formData.append("classroomId", classroomId);

    try {
      await axios.post("/api/upload/send-file", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      setStatus("File uploaded successfully");
    } catch (err) {
      console.error(err);
      setStatus("Upload failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <input type="file" onChange={handleFileChange} />
      <button type="submit" style={{ marginLeft: 10 }}>
        Send File
      </button>
      <p>{status}</p>
    </form>
  );
};

export default FileUpload;
