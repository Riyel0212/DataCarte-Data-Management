import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { MdOutlineDesignServices } from "react-icons/md";
import { FaCircleInfo } from "react-icons/fa6";
import { IoLogOut } from "react-icons/io5";
import { FaChalkboardTeacher } from "react-icons/fa"; // Added icon for Classrooms tab
import { useAuth } from "../contexts/AuthContext";

const sidebarWidthExpanded = 300;
const sidebarWidthCollapsed = 100;

export default function Sidebar({ onExpandChange }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const sidebarRef = useRef(null);
  const fileInputRef = useRef(null);
  const { logout, user } = useAuth();

  useEffect(() => {
    function handleClickOutside(event) {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setIsModalOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isModalOpen && fileInputRef.current) {
      fileInputRef.current.click();
    }
  }, [isModalOpen]);

  useEffect(() => {
    if (onExpandChange) {
      onExpandChange(isExpanded);
    }
  }, [isExpanded, onExpandChange]);

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => {
        setProfileImage(reader.result);
        setIsModalOpen(false);
      };
      reader.readAsDataURL(file);
    }
  }

  function handleMouseEnter() {
    setIsExpanded(true);
  }

  function handleMouseLeave() {
    setIsExpanded(false);
  }

  function handleLogout() {
    logout();
  }

  return (
    <>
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
          transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          willChange: "width",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          paddingTop: 20,
          boxSizing: "border-box",
          zIndex: 1000,
          boxShadow: isExpanded ? "2px 0 8px rgba(0,0,0,0.4)" : "none",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: "100%",
            padding: "0 16px",
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
            marginBottom: 40,
            boxSizing: "border-box",
          }}
          onClick={() => setIsModalOpen(true)}
          title="Click to change profile picture"
        >
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              backgroundColor: "#ddd",
              overflow: "hidden",
              border: "2px solid #999",
              flexShrink: 0,
            }}
          >
            {profileImage ? (
              <img
                src={profileImage}
                alt="Profile"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <div
                style={{
                  fontSize: 30,
                  color: "#888",
                  textAlign: "center",
                  lineHeight: "60px",
                }}
              >
                👤
              </div>
            )}
          </div>
          {isExpanded && (
            <span
              style={{
                marginLeft: 16,
                color: "#fff",
                fontWeight: 600,
                whiteSpace: "nowrap",
                userSelect: "none",
              }}
            >
              {user?.firstName || "Username"}
            </span>
          )}
        </div>

        <div style={{ flex: 1, width: "100%" }}>
          <Link
            to="/home"
            className={`sidebar-item ${isExpanded ? "expanded" : ""}`}
            tabIndex={0}
            style={{ textDecoration: "none" }}
          >
            <FaHome className="sidebar-icon" color="white" />
            {isExpanded && <span className="sidebar-label">Home</span>}
          </Link>

          <Link
            to="/about"
            className={`sidebar-item ${isExpanded ? "expanded" : ""}`}
            tabIndex={0}
            style={{ textDecoration: "none" }}
          >
            <FaCircleInfo className="sidebar-icon" color="white" />
            {isExpanded && <span className="sidebar-label">About</span>}
          </Link>

          <Link
            to="/services"
            className={`sidebar-item ${isExpanded ? "expanded" : ""}`}
            tabIndex={0}
            style={{ textDecoration: "none" }}
          >
            <MdOutlineDesignServices className="sidebar-icon" color="white" />
            {isExpanded && <span className="sidebar-label">Services</span>}
          </Link>

          {/* NEW Classrooms Tab */}
          <Link
            to="/classrooms"
            className={`sidebar-item ${isExpanded ? "expanded" : ""}`}
            tabIndex={0}
            style={{ textDecoration: "none" }}
          >
            <FaChalkboardTeacher className="sidebar-icon" color="white" />
            {isExpanded && <span className="sidebar-label">Classrooms</span>}
          </Link>
        </div>

        <div
          style={{
            width: "100%",
            padding: "16px",
            boxSizing: "border-box",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            marginTop: "auto",
          }}
        >
          <button
            onClick={handleLogout}
            className={`sidebar-item logout-item ${
              isExpanded ? "expanded" : ""
            }`}
            tabIndex={0}
            style={{
              textDecoration: "none",
              background: "none",
              border: "none",
              color: "inherit",
              font: "inherit",
              cursor: "pointer",
              outline: "inherit",
            }}
            title="Logout"
          >
            <IoLogOut className="sidebar-icon logout-icon" color="#ff6b6b" />
            {isExpanded && (
              <span className="sidebar-label logout-label">Logout</span>
            )}
          </button>
        </div>
      </div>

      {/* Modal for image upload here (unchanged) */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 2000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "#fff",
              padding: 20,
              borderRadius: 8,
              boxShadow: "0 2px 10px rgba(0,0,0,0.25)",
              width: 300,
              textAlign: "center",
            }}
          >
            <h2>Upload Profile Picture</h2>
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleImageChange}
              style={{ display: "none", pointerEvents: "none" }}
            />
            <button
              onClick={(e) => {
                e.preventDefault();
                if (fileInputRef.current) fileInputRef.current.click();
              }}
              style={{
                backgroundColor: "#007bff",
                border: "none",
                borderRadius: 4,
                color: "#fff",
                padding: "10px 20px",
                cursor: "pointer",
                marginTop: 10,
              }}
            >
              Choose Image
            </button>
            <button
              onClick={() => setIsModalOpen(false)}
              style={{
                backgroundColor: "#ccc",
                border: "none",
                borderRadius: 4,
                color: "#333",
                padding: "10px 20px",
                cursor: "pointer",
                marginTop: 10,
                marginLeft: 10,
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        .sidebar-item {
          display: flex;
          align-items: center;
          padding: 12px 16px;
          cursor: pointer;
          white-space: nowrap;
          width: 100%;
          border-radius: 6px;
          box-sizing: border-box;
          transition: background-color 0.3s ease;
          justify-content: flex-start;
          position: relative;
          text-decoration: none;
        }
        .sidebar-item:hover {
          background-color: rgba(255, 255, 255, 0.15);
        }
        .logout-item:hover {
          background-color: rgba(255, 107, 107, 0.15) !important;
        }
        .sidebar-icon {
          font-size: 18px;
          width: 40px;
          height: 40px;
          display: flex;
          justify-content: center;
          align-items: center;
          flex-shrink: 0;
          transition: transform 0.3s cubic-bezier(0.3, 0, 0.7, 1);
          will-change: transform;
          transform-origin: center center;
          color: white;
          border-radius: 6px;
          transform: scale(0.9);
          text-align: center;
          line-height: 1;
        }
        .logout-icon {
          color: #ff6b6b !important;
        }
        .sidebar-item.expanded .sidebar-icon {
          transform: scale(1.2);
        }
        .sidebar-label {
          margin-left: 12px;
          color: #fff;
          font-weight: 600;
          font-size: 16px;
          letter-spacing: 0.5px;
          white-space: nowrap;
          opacity: 0;
          max-width: 0;
          overflow: hidden;
          display: inline-block;
          transform-origin: left center;
          transform: scale(1);
          transition: max-width 0.3s ease, opacity 0.3s ease,
            transform 0.3s ease;
        }
        .logout-label {
          color: #ff6b6b !important;
        }
        .sidebar-item:hover .sidebar-label {
          opacity: 1;
          max-width: 150px;
          transform: scale(1.2);
          font-weight: 600;
        }
        .sidebar-item.expanded .sidebar-label {
          opacity: 1;
          max-width: 150px;
          transform: scale(1);
          font-weight: 600;
        }
      `}</style>
    </>
  );
}
