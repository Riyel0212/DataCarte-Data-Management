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
import RoleBasedRoute from "./components/RoleBasedRoute"; // <-- Add this import
import { AuthContext } from "./contexts/AuthContext";


import Login from "./components/Login";
import Register from "./components/Register";

import TeacherSidebar from "./components/TeacherSidebar";
import StudentSidebar from "./components/StudentSidebar";
import AdminSidebar from "./components/AdminSidebar";

import TeacherHomePage from "./pages/TeacherHomePage";
import TeacherClassroomsPage from "./pages/TeacherClassroomsPage";
import TeacherModulesPage from "./pages/TeacherModulesPage";

import StudentHomePage from "./pages/StudentHomePage";
import StudentAttendancePage from "./pages/StudentAttendancePage";
import StudentModulesPage from "./pages/StudentModulesPage";
import StudentTasksPage from "./pages/StudentTasksPage";
import StudentMessagesPage from "./pages/StudentMessagesPage";

import AdminDashboard from "./pages/AdminDashboard";
import UserManagement from "./pages/UserManagement";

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

function SidebarLayout({ SidebarComponent }) {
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
      <SidebarComponent onExpandChange={setIsExpanded} />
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
          padding: "20px",
        }}
      >
        <Outlet />
      </main>
    </div>
  );
}

// Redirect user on / to page based on role
function RequireRoleRedirect() {
  const { isAuthenticated, user, isLoading } = React.useContext(AuthContext);
  if (isLoading) return <div>Loading...</div>;

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  switch (user.role) {
    case "teacher":
      return <Navigate to="/teacher" replace />;
    case "student":
      return <Navigate to="/student" replace />;
    case "admin":
      return <Navigate to="/admin" replace />;
    default:
      return <Navigate to="/unauthorized" replace />;
  }
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protect all other routes */}
          <Route element={<PrivateRoute />}>
            {/* Teacher routes */}
            <Route element={<RoleBasedRoute allowedRoles={["teacher"]} />}>
              <Route
                path="/teacher"
                element={<SidebarLayout SidebarComponent={TeacherSidebar} />}
              >
                <Route index element={<TeacherHomePage />} />
                <Route path="classrooms" element={<TeacherClassroomsPage />} />
                <Route path="modules" element={<TeacherModulesPage />} />
                <Route path="about" element={<About />} />
                <Route path="services" element={<Services />} />
              </Route>
            </Route>

            {/* Student routes */}
            <Route element={<RoleBasedRoute allowedRoles={["student"]} />}>
              <Route
                path="/student"
                element={<SidebarLayout SidebarComponent={StudentSidebar} />}
              >
                <Route index element={<StudentHomePage />} />
                <Route path="attendance" element={<StudentAttendancePage />} />
                <Route path="modules" element={<StudentModulesPage />} />
                <Route path="tasks" element={<StudentTasksPage />} />
                <Route path="messages" element={<StudentMessagesPage />} />
                <Route path="about" element={<About />} />
                <Route path="services" element={<Services />} />
              </Route>
            </Route>

            {/* Admin routes */}
            <Route element={<RoleBasedRoute allowedRoles={["admin"]} />}>
              <Route
                path="/admin"
                element={<SidebarLayout SidebarComponent={AdminSidebar} />}
              >
                <Route index element={<AdminDashboard />} />
                <Route path="users" element={<UserManagement />} />
                <Route path="about" element={<About />} />
                <Route path="services" element={<Services />} />
              </Route>
            </Route>

            {/* Root redirect */}
            <Route path="/" element={<RequireRoleRedirect />} />
          </Route>

          {/* Catch all */}
          <Route
            path="*"
            element={
              <div style={{ padding: 40, textAlign: "center", color: "#666" }}>
                <h2>Page Not Found</h2>
                <p>The page you're looking for doesn't exist.</p>
              </div>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
