/**
 * =============================================
 *  INTERACT – Leaderboard Routes
 *  Gamification rankings
 * =============================================
 */

const express = require("express");
const router = express.Router();
const store = require("../data/store");

// GET /api/leaderboard – Get leaderboard
router.get("/", (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const leaderboard = store.getLeaderboard(limit);
  res.json({ leaderboard });
});

module.exports = router;
