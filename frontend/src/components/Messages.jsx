// src/components/Messages.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import FileUpload from "./FileUpload";

const Messages = ({ classroom }) => {
  const [messages, setMessages] = useState([]);

  // Fetch messages on mount or classroom change
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await axios.get(`/api/teacher/messages/${classroom._id}`);
        setMessages(res.data);
      } catch (err) {
        console.error("Failed to load messages", err);
      }
    };
    fetchMessages();
  }, [classroom]);

  return (
    <div>
      <h3>Messages for {classroom.name}</h3>
      <FileUpload classroomId={classroom._id} />
      <ul>
        {messages.map((msg) => (
          <li key={msg._id} style={{ marginBottom: 10 }}>
            <strong>
              {msg.sender.firstName} {msg.sender.lastName} (
              {msg.sender.username})
            </strong>
            :{" "}
            <a href={`/${msg.filepath}`} target="_blank" rel="noreferrer">
              {msg.filename}
            </a>
            <br />
            <small>{new Date(msg.createdAt).toLocaleString()}</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Messages;
