import React, { useState, useEffect } from "react";
import axios from "axios";

const ClassroomView = ({ classroom }) => {
  const [activeTab, setActiveTab] = useState("records");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (activeTab === "inbox") {
      setLoading(true);
      setError(null);
      axios
        .get(`/api/teacher/messages/${classroom._id}`)
        .then(({ data }) => setMessages(data))
        .catch(() => setError("Failed to fetch messages"))
        .finally(() => setLoading(false));
    }
  }, [activeTab, classroom]);

  return (
    <div>
      <h2 style={{ marginBottom: 20 }}>{classroom.name}</h2>

      <nav style={{ marginBottom: 20 }}>
        {["records", "attendance", "inbox"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              marginRight: 10,
              padding: "8px 16px",
              borderRadius: 6,
              border:
                activeTab === tab ? "2px solid #007bff" : "1px solid #ccc",
              backgroundColor: activeTab === tab ? "#e7f1ff" : "#fff",
              cursor: "pointer",
              fontWeight: activeTab === tab ? "600" : "400",
            }}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </nav>

      {activeTab === "inbox" ? (
        loading ? (
          <p>Loading inbox files...</p>
        ) : error ? (
          <p style={{ color: "red" }}>{error}</p>
        ) : messages.length === 0 ? (
          <p>No files received yet.</p>
        ) : (
          <ul>
            {messages.map((msg) => (
              <li key={msg._id} style={{ marginBottom: 10 }}>
                <strong>From:</strong> {msg.sender.firstName}{" "}
                {msg.sender.lastName} ({msg.sender.username})<br />
                <strong>File:</strong>{" "}
                <a
                  href={`/${msg.filepath}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {msg.filename}
                </a>
                <br />
                <small>
                  Sent at: {new Date(msg.createdAt).toLocaleString()}
                </small>
              </li>
            ))}
          </ul>
        )
      ) : (
        <p>
          Under construction:{" "}
          {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} tab content
        </p>
      )}
    </div>
  );
};

export default ClassroomView;
