const express = require("express");
const User = require("../models/User");
const Classroom = require("../models/Classroom");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

// Protect all by admin role
router.use(authMiddleware);
router.use(async (req, res, next) => {
  const user = await User.findById(req.userId);
  if (!user || user.role !== "admin") {
    return res.status(403).json({ message: "Admin access only" });
  }
  next();
});

// Get all users with optional role filter
router.get("/users", async (req, res) => {
  try {
    const roleFilter = req.query.role ? { role: req.query.role } : {};
    const users = await User.find(roleFilter).select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a teacher account (Admin only)
router.post("/users/teacher", async (req, res) => {
  try {
    const { username, email, password, firstName, lastName } = req.body;

    // Duplication check
    const exist = await User.findOne({ $or: [{ email }, { username }] });
    if (exist) return res.status(400).json({ message: "User exists" });

    const teacher = new User({
      username,
      email,
      password,
      firstName,
      lastName,
      role: "teacher",
    });
    await teacher.save();

    res.status(201).json({ message: "Teacher account created", teacher });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all classrooms
router.get("/classrooms", async (req, res) => {
  try {
    const classrooms = await Classroom.find().populate(
      "teacher",
      "firstName lastName"
    );
    res.json(classrooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete user by id
router.delete("/users/:id", async (req, res) => {
  try {
    if (req.params.id === req.userId) {
      return res.status(400).json({ message: "Cannot delete self" });
    }
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
