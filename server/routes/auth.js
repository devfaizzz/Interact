/**
 * =============================================
 *  INTERACT – Auth Routes
 *  Login / Register (simplified, no passwords)
 * =============================================
 */

const express = require("express");
const router = express.Router();
const store = require("../data/store");

// POST /api/auth/login – Login by email
router.post("/login", (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: "Email is required" });

  const user = store.getUserByEmail(email);
  if (!user) return res.status(404).json({ error: "User not found. Please register first." });

  res.json({ success: true, user });
});

// POST /api/auth/register – Register a new attendee
router.post("/register", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: "Name and email are required" });

  // Check if already exists
  const existing = store.getUserByEmail(email);
  if (existing) return res.status(409).json({ error: "User already exists", user: existing });

  const user = store.createUser(name, email);
  res.status(201).json({ success: true, user });
});

// GET /api/auth/user/:id – Get user profile
router.get("/user/:id", (req, res) => {
  const user = store.getUserById(req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json({ user });
});

module.exports = router;
