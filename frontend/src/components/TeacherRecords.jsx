// src/components/TeacherRecords.jsx
import React from "react";

const TeacherRecords = ({ classroom }) => {
  // Fetch and display teachers' records for this classroom here

  return (
    <div>
      <h3>Records for {classroom.name}</h3>
      <p>(Teacher records UI placeholder)</p>
    </div>
  );
};

export default TeacherRecords;
