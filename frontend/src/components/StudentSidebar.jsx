// src/components/StudentSidebar.jsx
import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaCalendarCheck,
  FaFolderOpen,
  FaTasks,
  FaEnvelope,
  FaSignOutAlt,
} from "react-icons/fa";
import { useAuth } from "../contexts/AuthContext";

const sidebarWidthExpanded = 300;
const sidebarWidthCollapsed = 100;

export default function StudentSidebar() {
  const [isExpanded, setIsExpanded] = useState(false);
  const { logout, user } = useAuth();
  const sidebarRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setIsExpanded(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMouseEnter = () => setIsExpanded(true);
  const handleMouseLeave = () => setIsExpanded(false);

  const handleLogout = () => {
    logout();
  };

  return (
    <div
      ref={sidebarRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        height: "100vh",
        width: isExpanded ? sidebarWidthExpanded : sidebarWidthCollapsed,
        backgroundColor: "#222",
        color: "#fff",
        transition: "width 0.3s",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        paddingTop: 20,
        boxSizing: "border-box",
        zIndex: 1000,
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "100%",
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          cursor: "default",
          marginBottom: 40,
          boxSizing: "border-box",
          userSelect: "none",
        }}
      >
        <div
          style={{
            width: 60,
            height: 60,
            borderRadius: "50%",
            backgroundColor: "#444",
            overflow: "hidden",
            border: "2px solid #999",
            flexShrink: 0,
            fontSize: 36,
            color: "#ddd",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {user?.firstName?.[0] || "S"}
        </div>
        {isExpanded && (
          <span
            style={{
              marginLeft: 16,
              fontWeight: 600,
              whiteSpace: "nowrap",
              flexGrow: 1,
            }}
          >
            {user?.firstName} {user?.lastName}
          </span>
        )}
      </div>

      <nav style={{ flex: 1, width: "100%" }}>
        <Link
          to="/student/attendance"
          style={linkStyle(isExpanded)}
          tabIndex={0}
          aria-label="Attendance"
        >
          <FaCalendarCheck style={iconStyle} />
          {isExpanded && <span style={labelStyle}>Attendance</span>}
        </Link>
        <Link
          to="/student/modules"
          style={linkStyle(isExpanded)}
          tabIndex={0}
          aria-label="Modules"
        >
          <FaFolderOpen style={iconStyle} />
          {isExpanded && <span style={labelStyle}>Modules</span>}
        </Link>
        <Link
          to="/student/tasks"
          style={linkStyle(isExpanded)}
          tabIndex={0}
          aria-label="Tasks"
        >
          <FaTasks style={iconStyle} />
          {isExpanded && <span style={labelStyle}>Tasks</span>}
        </Link>
        <Link
          to="/student/messages"
          style={linkStyle(isExpanded)}
          tabIndex={0}
          aria-label="Messages"
        >
          <FaEnvelope style={iconStyle} />
          {isExpanded && <span style={labelStyle}>Messages</span>}
        </Link>
      </nav>

      <button
        onClick={handleLogout}
        style={{
          ...linkStyle(isExpanded),
          border: "none",
          background: "none",
          width: "100%",
          cursor: "pointer",
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: isExpanded ? "flex-start" : "center",
          color: "#ff6b6b",
          fontWeight: "600",
          fontSize: 16,
          marginBottom: 20,
        }}
        aria-label="Logout"
      >
        <FaSignOutAlt style={{ ...iconStyle, color: "#ff6b6b" }} />
        {isExpanded && (
          <span style={{ ...labelStyle, color: "#ff6b6b" }}>Logout</span>
        )}
      </button>
    </div>
  );
}

const linkStyle = (isExpanded) => ({
  display: "flex",
  alignItems: "center",
  padding: "12px 16px",
  cursor: "pointer",
  whiteSpace: "nowrap",
  width: "100%",
  borderRadius: 6,
  boxSizing: "border-box",
  color: "#fff",
  textDecoration: "none",
  fontWeight: 500,
  userSelect: "none",
  justifyContent: isExpanded ? "flex-start" : "center",
  transition: "background-color 0.3s ease",
  marginBottom: 12,
});

const iconStyle = {
  fontSize: 22,
  marginRight: 10,
  color: "#9ca3af",
  minWidth: 24,
  minHeight: 24,
};

const labelStyle = {
  fontSize: 16,
};
