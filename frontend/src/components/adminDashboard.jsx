// src/pages/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [userCounts, setUserCounts] = useState({
    students: 0,
    teachers: 0,
    admins: 0,
  });
  const [classroomsCount, setClassroomsCount] = useState(0);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [studentsRes, teachersRes, adminsRes, classroomsRes] =
          await Promise.all([
            axios.get("/api/admin/users?role=student"),
            axios.get("/api/admin/users?role=teacher"),
            axios.get("/api/admin/users?role=admin"),
            axios.get("/api/admin/classrooms"),
          ]);
        setUserCounts({
          students: studentsRes.data.length,
          teachers: teachersRes.data.length,
          admins: adminsRes.data.length,
        });
        setClassroomsCount(classroomsRes.data.length);
      } catch (err) {
        console.error("Failed to load dashboard data", err);
      }
    };
    fetchCounts();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Admin Dashboard</h1>
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
        <StatCard
          color="#4caf50"
          label="Students"
          count={userCounts.students}
        />
        <StatCard
          color="#2196f3"
          label="Teachers"
          count={userCounts.teachers}
        />
        <StatCard color="#ff9800" label="Admins" count={userCounts.admins} />
        <StatCard color="#9c27b0" label="Classrooms" count={classroomsCount} />
      </div>
    </div>
  );
};

const StatCard = ({ color, label, count }) => (
  <div
    style={{
      backgroundColor: color,
      color: "white",
      padding: 20,
      borderRadius: 10,
      flex: "1 1 150px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
      textAlign: "center",
    }}
  >
    <div style={{ fontSize: 40, fontWeight: "bold" }}>{count}</div>
    <div style={{ fontSize: 18 }}>{label}</div>
  </div>
);

export default AdminDashboard;
