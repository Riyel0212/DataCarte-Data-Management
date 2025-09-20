import React, { useEffect, useState } from "react";
import axios from "axios";

const ClassroomsGallery = ({ onSelect }) => {
  const [classrooms, setClassrooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Replace with current logged-in teacher ID from context or auth provider
    const teacherId = "currentTeacherIdPlaceholder";

    async function fetchClassrooms() {
      try {
        const { data } = await axios.get(
          `/api/teacher/classrooms/${teacherId}`
        );
        setClassrooms(data);
      } catch (err) {
        setError("Failed to load classrooms");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchClassrooms();
  }, []);

  if (loading) return <p>Loading classrooms...</p>;
  if (error) return <p>{error}</p>;

  if (classrooms.length === 0) return <p>No classrooms found.</p>;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: 20,
      }}
    >
      {classrooms.map((room) => (
        <div
          key={room._id}
          onClick={() => onSelect(room)}
          tabIndex={0}
          role="button"
          style={{
            cursor: "pointer",
            padding: 20,
            borderRadius: 10,
            boxShadow: "0 2px 8px rgb(0 0 0 / 0.1)",
            backgroundColor: "#fff",
            userSelect: "none",
            transition: "transform 0.2s ease",
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onSelect(room);
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "scale(1.05)")
          }
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          <h3 style={{ marginBottom: 10 }}>{room.name}</h3>
        </div>
      ))}
    </div>
  );
};

export default ClassroomsGallery;
