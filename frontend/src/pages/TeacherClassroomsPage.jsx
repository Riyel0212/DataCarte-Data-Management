// src/pages/TeacherClassroomsPage.jsx
import React, { useState } from "react";
import ClassroomsGallery from "../components/ClassroomsGallery";
import TeacherClassroomView from "../components/TeacherClassroomView";

const TeacherClassroomsPage = () => {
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
          <TeacherClassroomView classroom={selectedClassroom} />
        </>
      )}
    </div>
  );
};

export default TeacherClassroomsPage;
