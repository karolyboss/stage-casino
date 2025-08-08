const mongoose = require("mongoose");

const kenoLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  betAmount: Number,
  selectedNumbers: [Number],
  drawnNumbers: [Number],
  matches: Number,
  payout: Number,
  win: Boolean,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("KenoLog", kenoLogSchema);
