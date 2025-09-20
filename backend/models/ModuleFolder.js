// backend/models/ModuleFolder.js
const mongoose = require("mongoose");

const ModuleFolderSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    classrooms: [{ type: mongoose.Schema.Types.ObjectId, ref: "Classroom" }], // classrooms with access
  },
  { timestamps: true }
);

module.exports = mongoose.model("ModuleFolder", ModuleFolderSchema);
