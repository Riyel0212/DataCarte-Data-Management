// src/pages/StudentAttendancePage.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext";

const StudentAttendancePage = () => {
  const { user } = useAuth();
  const [attendanceLog, setAttendanceLog] = useState([]);

  useEffect(() => {
    // On login, call attendance API to mark attendance
    const markAttendance = async () => {
      try {
        await axios.post("/api/attendance/mark", { studentId: user._id });
        // Fetch updated attendance log after marking
        const res = await axios.get(`/api/attendance/log/${user._id}`);
        setAttendanceLog(res.data);
      } catch (err) {
        console.error("Attendance error", err);
      }
    };
    markAttendance();
  }, [user._id]);

  return (
    <div>
      <h2>Attendance Log</h2>
      {attendanceLog.length === 0 ? (
        <p>No attendance records yet.</p>
      ) : (
        <ul>
          {attendanceLog.map((entry) => (
            <li key={entry._id}>
              {new Date(entry.date).toLocaleDateString()} - Present
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StudentAttendancePage;
