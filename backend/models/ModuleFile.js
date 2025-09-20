// backend/models/ModuleFile.js
const mongoose = require("mongoose");

const ModuleFileSchema = new mongoose.Schema({
  folder: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ModuleFolder",
    required: true,
  },
  filename: { type: String, required: true },
  filepath: { type: String, required: true },
  uploadedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("ModuleFile", ModuleFileSchema);
