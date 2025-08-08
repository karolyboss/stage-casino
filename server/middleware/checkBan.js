const User = require("../models/User");

async function checkBan(req, res, next) {
  try {
    const userId = req.body.userId;
    if (!userId) return res.status(400).json({ error: "Missing user ID" });

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });
    if (user.isBanned) return res.status(403).json({ error: "Account banned" });

    req.user = user;
    next();
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}

module.exports = checkBan;