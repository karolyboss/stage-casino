const mongoose = require("mongoose");

const crashLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  betAmount: Number,
  cashoutMultiplier: Number,
  crashPoint: Number,
  win: Boolean,
  payout: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("CrashLog", crashLogSchema);