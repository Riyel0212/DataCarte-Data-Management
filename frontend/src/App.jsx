import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./providers/AuthProvider";
import PrivateRoute from "./components/PrivateRoute";
import Login from "./components/Login";
import Register from "./components/Register";
import Sidebar from "./components/Sidebar";
import ClassroomsGallery from "./components/ClassroomsGallery";
import ClassroomView from "./components/ClassroomView";
import UserHomePage from "./pages/UserHomePage";

// Placeholder pages
function About() {
  return (
    <div style={{ padding: 40 }}>
      <h2 style={{ color: "#333", marginBottom: 20 }}>About Page</h2>
      <p style={{ color: "#666", lineHeight: 1.6 }}>Halo</p>
    </div>
  );
}

function Services() {
  return (
    <div style={{ padding: 40 }}>
      <h2 style={{ color: "#333", marginBottom: 20 }}>Services Page</h2>
      <p style={{ color: "#666", lineHeight: 1.6 }}>Halo</p>
    </div>
  );
}

// Page managing gallery or classroom detail view
function ClassroomsPage() {
  const [selectedClassroom, setSelectedClassroom] = useState(null);

  return (
    <div style={{ padding: 20 }}>
      {!selectedClassroom ? (
        <ClassroomsGallery onSelect={setSelectedClassroom} />
      ) : (
        <>
          <button
            onClick={() => setSelectedClassroom(null)}
            style={{ marginBottom: 20 }}
          >
            &larr; Back to Classrooms
          </button>
          <ClassroomView classroom={selectedClassroom} />
        </>
      )}
    </div>
  );
}

function SidebarLayout() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        position: "relative",
        backgroundColor: "#f8f9fa",
      }}
    >
      <Sidebar onExpandChange={setIsExpanded} />
      <main
        style={{
          flexGrow: 1,
          marginLeft: isExpanded ? "300px" : "100px",
          minHeight: "100vh",
          transition: "margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          backgroundColor: "white",
          boxShadow: isExpanded ? "-2px 0 8px rgba(0,0,0,0.1)" : "none",
          position: "relative",
          zIndex: 1,
        }}
      >
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Private Routes */}
            <Route element={<PrivateRoute />}>
              <Route path="/" element={<SidebarLayout />}>
                <Route index element={<Navigate to="/home" replace />} />
                <Route path="home" element={<UserHomePage />} />
                <Route path="about" element={<About />} />
                <Route path="services" element={<Services />} />
                <Route path="classrooms" element={<ClassroomsPage />} />
              </Route>
            </Route>

            <Route
              path="*"
              element={
                <div
                  style={{ padding: 40, textAlign: "center", color: "#666" }}
                >
                  <h2>Page Not Found</h2>
                  <p>The page you're looking for doesn't exist.</p>
                </div>
              }
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}
