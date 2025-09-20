const mongoose = require("mongoose");

// Classroom model associates a classroom with a teacher user
const classroomSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Classroom", classroomSchema);
