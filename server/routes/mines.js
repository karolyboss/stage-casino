const express = require("express");
const router = express.Router();
const User = require("../models/User");
const checkBan = require("../middleware/checkBan");
const { MINES_EDGE } = require("../config/houseEdge");

router.post("/play", checkBan, async (req, res) => {
  const { betAmount, gridSize, mineCount } = req.body;
  const user = req.user;

  if (betAmount <= 0 || gridSize < 5 || mineCount < 1 || mineCount >= gridSize) {
    return res.status(400).json({ error: "Invalid input" });
  }

  if (user.balance < betAmount) {
    return res.status(400).json({ error: "Insufficient balance" });
  }

  const totalTiles = gridSize;
  const bombTiles = new Set();
  while (bombTiles.size < mineCount) {
    bombTiles.add(Math.floor(Math.random() * totalTiles));
  }

  const safeTiles = [...Array(totalTiles).keys()].filter(i => !bombTiles.has(i));
  const safeTile = safeTiles[Math.floor(Math.random() * safeTiles.length)];

  const win = true; // frontend dönti el meddig játszik
  const payoutMultiplier = ((gridSize - mineCount) / gridSize) * (1 - MINES_EDGE);
  const payout = parseFloat((betAmount * payoutMultiplier).toFixed(2));

  user.balance += payout - betAmount;
  await user.save();

  res.json({ mineCount, gridSize, payout, win, newBalance: user.balance });
});

module.exports = router;
