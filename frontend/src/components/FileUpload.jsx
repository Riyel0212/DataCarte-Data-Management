// Student file upload form to send file to a teacher's classroom

import React, { useState } from "react";
import axios from "axios";

const FileUpload = ({ senderId, classroomId }) => {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setStatus("Please select a file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("senderId", senderId);
    formData.append("classroomId", classroomId);

    try {
      await axios.post("/api/upload/send-file", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setStatus("File uploaded successfully");
    } catch (error) {
      setStatus("Upload failed");
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="file" onChange={handleFileChange} />
      <button type="submit">Send File</button>
      <p>{status}</p>
    </form>
  );
};

export default FileUpload;
