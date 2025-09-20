const express = require("express");
const multer = require("multer");
const path = require("path");
const Message = require("../models/Message");

const router = express.Router();

// Configure multer storage in server/uploads folder
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// POST /api/upload/send-file
// Handles student's file upload to a classroom
router.post("/send-file", upload.single("file"), async (req, res) => {
  const { senderId, classroomId } = req.body;
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  try {
    const message = new Message({
      sender: senderId,
      classroom: classroomId,
      filename: req.file.originalname,
      filepath: req.file.path,
    });
    await message.save();
    res
      .status(201)
      .json({ message: "File uploaded successfully", data: message });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
