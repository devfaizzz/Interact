/**
 * =============================================
 *  INTERACT – Admin Routes
 *  Dashboard stats, user management
 * =============================================
 */

const express = require("express");
const router = express.Router();
const store = require("../data/store");
const { schedule, speakers } = require("../data/eventData");

// GET /api/admin/stats – Get engagement statistics
router.get("/stats", (req, res) => {
  const stats = store.getAdminStats();
  res.json({ stats });
});

// GET /api/admin/users – Get all attendees
router.get("/users", (req, res) => {
  const attendees = store.getAllAttendees();
  res.json({ attendees });
});

// GET /api/admin/schedule – Get event schedule
router.get("/schedule", (req, res) => {
  res.json({ schedule });
});

// GET /api/admin/speakers – Get speakers
router.get("/speakers", (req, res) => {
  res.json({ speakers });
});

module.exports = router;
