const express = require("express");
const Classroom = require("../models/Classroom");
const Message = require("../models/Message");

const router = express.Router();

// GET /api/teacher/classrooms/:teacherId
router.get("/classrooms/:teacherId", async (req, res) => {
  try {
    const classrooms = await Classroom.find({ teacher: req.params.teacherId });
    res.json(classrooms);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/teacher/messages/:classroomId
router.get("/messages/:classroomId", async (req, res) => {
  try {
    const messages = await Message.find({
      classroom: req.params.classroomId,
    }).populate("sender", "username firstName lastName");
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
