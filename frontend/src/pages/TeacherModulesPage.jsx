// src/pages/TeacherModulesPage.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const TeacherModulesPage = () => {
  const [folders, setFolders] = useState([]);
  const [newFolderName, setNewFolderName] = useState("");
  const [newFolderClassrooms, setNewFolderClassrooms] = useState([]);
  const [classrooms, setClassrooms] = useState([]);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [uploadFile, setUploadFile] = useState(null);
  const [folderFiles, setFolderFiles] = useState([]);

  // Fetch folders and classrooms on mount
  useEffect(() => {
    fetchFolders();
    fetchClassrooms();
  }, []);

  // Fetch folders
  const fetchFolders = async () => {
    try {
      const res = await axios.get("/api/teacher/modules/folders");
      setFolders(res.data);
      setSelectedFolder(null);
      setFolderFiles([]);
    } catch (err) {
      console.error("Failed to fetch folders", err);
    }
  };

  // Fetch classrooms for folder scope selection (teacher's classrooms)
  const fetchClassrooms = async () => {
    try {
      const res = await axios.get("/api/teacher/classrooms/me"); // You need to implement /me route returning teacher's classrooms
      setClassrooms(res.data);
    } catch (err) {
      console.error("Failed to fetch classrooms", err);
    }
  };

  // Create new folder
  const createFolder = async () => {
    if (!newFolderName || newFolderClassrooms.length === 0) {
      alert("Folder name and classrooms selection are required.");
      return;
    }
    try {
      await axios.post("/api/teacher/modules/folders", {
        name: newFolderName,
        classrooms: newFolderClassrooms,
      });
      setNewFolderName("");
      setNewFolderClassrooms([]);
      fetchFolders();
    } catch (err) {
      console.error("Failed to create folder", err);
    }
  };

  // On select folder, fetch files
  const selectFolder = async (folder) => {
    setSelectedFolder(folder);
    try {
      const res = await axios.get(
        `/api/teacher/modules/folder/${folder._id}/files`
      );
      setFolderFiles(res.data);
    } catch (err) {
      console.error("Failed to fetch folder files", err);
    }
  };

  // Upload file to selected folder
  const uploadFileToFolder = async () => {
    if (!uploadFile || !selectedFolder) return;
    const formData = new FormData();
    formData.append("file", uploadFile);
    formData.append("folderId", selectedFolder._id);
    try {
      await axios.post("/api/teacher/modules/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setUploadFile(null);
      fetchFolders();
      selectFolder(selectedFolder);
    } catch (err) {
      console.error("Failed to upload file", err);
    }
  };

  // Handle classroom multiselect change
  const toggleClassroom = (clsId) => {
    setNewFolderClassrooms((prev) =>
      prev.includes(clsId)
        ? prev.filter((id) => id !== clsId)
        : [...prev, clsId]
    );
  };

  return (
    <div style={{ display: "flex", gap: 30, flexWrap: "wrap" }}>
      {/* Folder creation */}
      <div style={{ flex: "1 1 300px", maxWidth: 400 }}>
        <h3>Create New Folder</h3>
        <input
          placeholder="Folder (Subject) Name"
          value={newFolderName}
          onChange={(e) => setNewFolderName(e.target.value)}
          style={{ width: "100%", marginBottom: 12 }}
        />
        <div style={{ marginBottom: 12 }}>
          <label>
            <strong>Select Classrooms</strong>
          </label>
          <div
            style={{
              maxHeight: 150,
              overflowY: "auto",
              border: "1px solid #ccc",
              padding: 8,
            }}
          >
            {classrooms.length === 0 ? (
              <p>No classrooms found.</p>
            ) : (
              classrooms.map((cls) => (
                <div key={cls._id}>
                  <label>
                    <input
                      type="checkbox"
                      checked={newFolderClassrooms.includes(cls._id)}
                      onChange={() => toggleClassroom(cls._id)}
                    />{" "}
                    {cls.name}
                  </label>
                </div>
              ))
            )}
          </div>
        </div>
        <button onClick={createFolder} style={{ padding: "6px 12px" }}>
          Create Folder
        </button>
      </div>

      {/* Folder list */}
      <div style={{ flex: "2 1 600px" }}>
        <h3>Your Folders</h3>
        {folders.length === 0 ? (
          <p>No folders created yet</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {folders.map((folder) => (
              <li
                key={folder._id}
                style={{
                  padding: 8,
                  border: "1px solid #ccc",
                  marginBottom: 6,
                  cursor: "pointer",
                  backgroundColor:
                    selectedFolder?._id === folder._id ? "#e0e7ff" : "white",
                }}
                onClick={() => selectFolder(folder)}
              >
                <strong>{folder.name}</strong>
                <br />
                <span style={{ fontSize: 12, color: "#555" }}>
                  Accessible to:{" "}
                  {folder.classrooms?.map((c) => c.name).join(", ") || "None"}
                </span>
              </li>
            ))}
          </ul>
        )}

        {/* Upload to selected folder */}
        {selectedFolder && (
          <div style={{ marginTop: 20 }}>
            <h4>Upload Module to "{selectedFolder.name}"</h4>
            <input
              type="file"
              onChange={(e) => setUploadFile(e.target.files[0])}
              style={{ marginBottom: 10 }}
            />
            <br />
            <button
              onClick={uploadFileToFolder}
              disabled={!uploadFile}
              style={{ padding: "6px 12px" }}
            >
              Upload
            </button>

            <h4 style={{ marginTop: 20 }}>Files in this folder:</h4>
            {folderFiles.length === 0 ? (
              <p>No files yet</p>
            ) : (
              <ul>
                {folderFiles.map((file) => (
                  <li key={file._id}>
                    <a
                      href={`/${file.filepath}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {file.filename}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherModulesPage;
