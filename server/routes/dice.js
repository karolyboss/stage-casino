const express = require("express");
const router = express.Router();
const DiceLog = require("../models/DiceLog");
const User = require("../models/User");
const checkBan = require("../middleware/checkBan");
const { DICE_EDGE } = require("../config/houseEdge");

router.post("/play", checkBan, async (req, res) => {
  const { betAmount, rollUnder } = req.body;
  const user = req.user;

  if (betAmount <= 0 || rollUnder < 1 || rollUnder > 96) {
    return res.status(400).json({ error: "Invalid input" });
  }

  if (user.balance < betAmount) {
    return res.status(400).json({ error: "Insufficient balance" });
  }

  const result = Math.floor(Math.random() * 100) + 1;
  const win = result < rollUnder;
  const payoutMultiplier = (100 / (rollUnder)) * (1 - DICE_EDGE);
  const payout = win ? betAmount * payoutMultiplier : 0;

  user.balance += payout - betAmount;
  await user.save();

  const log = new DiceLog({
    userId: user._id,
    betAmount,
    rollUnder,
    result,
    win,
    payout
  });
  await log.save();

  res.json({ result, win, payout, newBalance: user.balance });
});

module.exports = router;
