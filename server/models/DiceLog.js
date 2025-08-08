const mongoose = require("mongoose");

const diceLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  betAmount: Number,
  rollUnder: Number,
  result: Number,
  win: Boolean,
  payout: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("DiceLog", diceLogSchema);
