const express = require("express");
const router = express.Router();
const KenoLog = require("../models/KenoLog");
const User = require("../models/User");
const checkBan = require("../middleware/checkBan");
const { KENO_EDGE } = require("../config/houseEdge");

function drawNumbers(count, max) {
  const numbers = new Set();
  while (numbers.size < count) {
    numbers.add(Math.floor(Math.random() * max) + 1);
  }
  return Array.from(numbers);
}

router.post("/play", checkBan, async (req, res) => {
  const { selectedNumbers, betAmount } = req.body;
  const user = req.user;

  if (!Array.isArray(selectedNumbers) || selectedNumbers.length < 1 || selectedNumbers.length > 10) {
    return res.status(400).json({ error: "Invalid number selection" });
  }

  if (user.balance < betAmount || betAmount <= 0) {
    return res.status(400).json({ error: "Invalid bet" });
  }

  const drawnNumbers = drawNumbers(20, 40);
  const matches = selectedNumbers.filter(n => drawnNumbers.includes(n)).length;
  const baseMultiplier = matches * 0.5;
  const payout = parseFloat((betAmount * baseMultiplier * (1 - KENO_EDGE)).toFixed(2));
  const win = matches > 0;

  user.balance += payout - betAmount;
  await user.save();

  const log = new KenoLog({
    userId: user._id,
    betAmount,
    selectedNumbers,
    drawnNumbers,
    matches,
    payout,
    win
  });
  await log.save();

  res.json({ drawnNumbers, matches, payout, win, newBalance: user.balance });
});

module.exports = router;
