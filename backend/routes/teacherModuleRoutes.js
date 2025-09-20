// backend/routes/teacherModulesRoutes.js
const express = require("express");
const multer = require("multer");
const path = require("path");
const ModuleFolder = require("../models/ModuleFolder");
const ModuleFile = require("../models/ModuleFile");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

// Multer storage config for uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/modules/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

router.use(authMiddleware);

// Create new folder (subject)
router.post("/folders", async (req, res) => {
  try {
    const { name, classrooms } = req.body;
    const folder = new ModuleFolder({
      name,
      teacher: req.userId,
      classrooms,
    });
    await folder.save();
    res.status(201).json(folder);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all folders for teacher
router.get("/folders", async (req, res) => {
  try {
    const folders = await ModuleFolder.find({ teacher: req.userId }).populate(
      "classrooms",
      "name"
    );
    res.json(folders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Upload a module file into folder
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const { folderId } = req.body;
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    // Validate folder ownership and existence
    const folder = await ModuleFolder.findOne({
      _id: folderId,
      teacher: req.userId,
    });
    if (!folder)
      return res
        .status(403)
        .json({ error: "Folder not found or access denied" });

    const moduleFile = new ModuleFile({
      folder: folderId,
      filename: req.file.originalname,
      filepath: req.file.path,
    });
    await moduleFile.save();
    res.status(201).json(moduleFile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get files by folder
router.get("/folder/:folderId/files", async (req, res) => {
  try {
    const files = await ModuleFile.find({ folder: req.params.folderId });
    res.json(files);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
