// createAdmin.js (run once)
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

async function createAdminUser() {
  await mongoose.connect(
    process.env.MONGODB_URI || "mongodb://localhost:27017/mern_auth"
  );

  const existingAdmin = await User.findOne({ role: "admin" });
  if (existingAdmin) {
    console.log("Admin already exists");
    process.exit(0);
  }

  const hashedPassword = await bcrypt.hash("FurinaDeFontaine1013@", 12);

  const admin = new User({
    username: "admin",
    email: "johnandreisumague@gmail.com",
    firstName: "Admin",
    lastName: "User",
    password: hashedPassword,
    role: "admin", // Make sure your User schema has this field
  });

  await admin.save();
  console.log("Admin user created successfully");
  process.exit(0);
}

createAdminUser().catch(console.error);
