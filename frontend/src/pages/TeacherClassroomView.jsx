// src/components/TeacherClassroomView.jsx
import React, { useState } from "react";
import TeacherRecords from "./TeacherRecords"; // will now be SpreadsheetEditor
import SpreadsheetEditor from "./SpreadsheetEditor"; // attendance tab can also use SpreadsheetEditor
import Messages from "./Messages";

const tabs = [
  { id: "records", label: "Records" },
  { id: "attendance", label: "Attendance" },
  { id: "messages", label: "Messages" },
];

const TeacherClassroomView = ({ classroom }) => {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  const renderContent = () => {
    switch (activeTab) {
      case "records":
        // Use SpreadsheetEditor here for records
        return <SpreadsheetEditor />;
      case "attendance":
        // Attendance spreadsheet editor
        return <SpreadsheetEditor />;
      case "messages":
        // Messaging UI
        return <Messages classroom={classroom} />;
      default:
        return null;
    }
  };

  return (
    <div>
      <h2>{classroom.name}</h2>
      <nav style={{ marginBottom: 20 }}>
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            style={{
              marginRight: 12,
              padding: "10px 18px",
              borderRadius: 6,
              border: activeTab === id ? "2px solid #007bff" : "1px solid #ccc",
              backgroundColor: activeTab === id ? "#e7f1ff" : "#fff",
              cursor: "pointer",
              fontWeight: activeTab === id ? "600" : "400",
            }}
          >
            {label}
          </button>
        ))}
      </nav>

      <div>{renderContent()}</div>
    </div>
  );
};

export default TeacherClassroomView;
