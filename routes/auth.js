const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Seed default admin: email admin@example.com / password admin123
router.get("/seed-admin", async (req, res) => {
  try {
    const existing = await User.findOne({ email: "admin@example.com" });
    if (!existing) {
      await User.create({
        email: "admin@example.com",
        password: "admin123",
        role: "admin"
      });
    }
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, message: "Server error" });
  }
});

// Login (very basic, no JWT, for assignment/demo)
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res
      .status(400)
      .json({ success: false, message: "Email and password required" });
  }

  const user = await User.findOne({ email, password });
  if (!user) {
    return res
      .status(401)
      .json({ success: false, message: "Invalid credentials" });
  }

  res.json({ success: true, role: user.role });
});

module.exports = router;
