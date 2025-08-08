const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: String,
  password: String,
  balance: { type: Number, default: 1000 },
  isAdmin: { type: Boolean, default: false },
  isBanned: { type: Boolean, default: false }
});

module.exports = mongoose.model("User", userSchema);
