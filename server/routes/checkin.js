/**
 * =============================================
 *  INTERACT – Check-in & QR Routes
 *  Simulated QR check-in system
 * =============================================
 */

const express = require("express");
const router = express.Router();
const store = require("../data/store");

// POST /api/checkin – Check in a user
router.post("/", (req, res) => {
  const { userId } = req.body;
  if (!userId) return res.status(400).json({ error: "userId is required" });

  const result = store.checkinUser(userId);
  if (!result) return res.status(404).json({ error: "User not found" });

  if (result.alreadyCheckedIn) {
    return res.json({
      success: true,
      message: "You're already checked in!",
      pointsEarned: 0,
      user: result.user,
    });
  }

  res.json({
    success: true,
    message: "🎉 Check-in successful! Welcome to TechVerse 2026!",
    pointsEarned: 50,
    user: result.user,
  });
});

// POST /api/checkin/scan – Simulate QR scan
router.post("/scan", (req, res) => {
  const { qrCode } = req.body;
  if (!qrCode) return res.status(400).json({ error: "qrCode is required" });

  // Find user by QR code
  const user = store.users.find((u) => u.qrCode === qrCode);
  if (!user) return res.status(404).json({ error: "Invalid QR code" });

  const result = store.checkinUser(user.id);

  res.json({
    success: true,
    message: result.alreadyCheckedIn
      ? "Already checked in!"
      : "🎉 QR Scan successful! You're checked in!",
    pointsEarned: result.alreadyCheckedIn ? 0 : 50,
    user: result.user,
  });
});

// GET /api/checkin/qr/:userId – Get QR data for a user
router.get("/qr/:userId", (req, res) => {
  const user = store.getUserById(req.params.userId);
  if (!user) return res.status(404).json({ error: "User not found" });

  res.json({
    qrCode: user.qrCode,
    name: user.name,
    checkedIn: user.checkedIn,
    checkinTime: user.checkinTime,
  });
});

module.exports = router;
