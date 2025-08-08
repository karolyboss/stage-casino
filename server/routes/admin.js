const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const CrashLog = require("../models/CrashLog");

// Get all users (admin)
router.get("/users", async (req, res) => {
  const authHeader = req.headers["x-admin-secret"];
  if (!authHeader) return res.status(401).json({ error: "Missing admin secret" });

  const [email, plain] = Buffer.from(authHeader, "base64").toString().split(":");

  try {
    const admin = await User.findOne({ email });
    if (!admin || !admin.isAdmin) return res.status(403).json({ error: "Forbidden" });

    const match = await bcrypt.compare(plain, admin.password);
    if (!match) return res.status(401).json({ error: "Invalid password" });

    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Ban or unban user
router.post("/ban-user", async (req, res) => {
  const { userId, isBanned } = req.body;
  const authHeader = req.headers["x-admin-secret"];
  const [email, plain] = Buffer.from(authHeader, "base64").toString().split(":");

  try {
    const admin = await User.findOne({ email });
    if (!admin || !admin.isAdmin) return res.status(403).json({ error: "Forbidden" });

    const match = await bcrypt.compare(plain, admin.password);
    if (!match) return res.status(401).json({ error: "Invalid password" });

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    user.isBanned = isBanned;
    await user.save();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update balance
router.post("/update-balance", async (req, res) => {
  const authHeader = req.headers["x-admin-secret"];
  if (!authHeader) return res.status(401).json({ error: "Missing admin secret" });

  const [email, plain] = Buffer.from(authHeader, "base64").toString().split(":");

  try {
    const admin = await User.findOne({ email });
    if (!admin || !admin.isAdmin) return res.status(403).json({ error: "Forbidden" });

    const match = await bcrypt.compare(plain, admin.password);
    if (!match) return res.status(401).json({ error: "Invalid password" });

    const { userId, amount } = req.body;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    user.balance += parseFloat(amount);
    await user.save();

    res.json({ success: true, newBalance: user.balance });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Delete user
router.post("/delete-user", async (req, res) => {
  const authHeader = req.headers["x-admin-secret"];
  if (!authHeader) return res.status(401).json({ error: "Missing admin secret" });

  const [email, plain] = Buffer.from(authHeader, "base64").toString().split(":");

  try {
    const admin = await User.findOne({ email });
    if (!admin || !admin.isAdmin) return res.status(403).json({ error: "Forbidden" });

    const match = await bcrypt.compare(plain, admin.password);
    if (!match) return res.status(401).json({ error: "Invalid password" });

    const { userId } = req.body;
    await User.findByIdAndDelete(userId);

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Get Crash logs for user
router.get("/logs/crash/:userId", async (req, res) => {
  const authHeader = req.headers["x-admin-secret"];
  if (!authHeader) return res.status(401).json({ error: "Missing admin secret" });

  const [email, plain] = Buffer.from(authHeader, "base64").toString().split(":");

  try {
    const admin = await User.findOne({ email });
    if (!admin || !admin.isAdmin) return res.status(403).json({ error: "Forbidden" });

    const match = await bcrypt.compare(plain, admin.password);
    if (!match) return res.status(401).json({ error: "Invalid password" });

    const logs = await CrashLog.find({ userId: req.params.userId }).sort({ createdAt: -1 });

    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
