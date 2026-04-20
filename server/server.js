/**
 * =============================================
 *  INTERACT – Express Server
 *  Smart Event AI Platform Backend
 * =============================================
 */

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ─────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Request Logger ─────────────────────────────
app.use((req, res, next) => {
  const timestamp = new Date().toISOString().slice(11, 19);
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
});

// ── API Routes ─────────────────────────────────
app.use("/api/auth", require("./routes/auth"));
app.use("/api/chat", require("./routes/chat"));
app.use("/api/checkin", require("./routes/checkin"));
app.use("/api/navigation", require("./routes/navigation"));
app.use("/api/leaderboard", require("./routes/leaderboard"));
app.use("/api/admin", require("./routes/admin"));

// ── Health Check ───────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    name: "Interact API",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

// ── Event Info endpoint ────────────────────────
app.get("/api/event", (req, res) => {
  const { eventInfo, schedule, speakers } = require("./data/eventData");
  res.json({ eventInfo, schedule, speakers });
});

// ── Start Server ───────────────────────────────
app.listen(PORT, () => {
  console.log(`
  ╔══════════════════════════════════════════╗
  ║                                          ║
  ║   ✨  INTERACT Server Running  ✨        ║
  ║                                          ║
  ║   🌐  http://localhost:${PORT}              ║
  ║   📡  API ready at /api                  ║
  ║                                          ║
  ╚══════════════════════════════════════════╝
  `);
});
