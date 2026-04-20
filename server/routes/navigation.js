/**
 * =============================================
 *  INTERACT – Navigation Routes
 *  Venue map & pathfinding
 * =============================================
 */

const express = require("express");
const router = express.Router();
const { mapSections, navigationPaths } = require("../data/eventData");
const store = require("../data/store");

// GET /api/navigation/map – Get venue map data
router.get("/map", (req, res) => {
  res.json({ sections: mapSections });
});

// POST /api/navigation/directions – Get directions between two sections
router.post("/directions", (req, res) => {
  const { from, to, userId } = req.body;

  if (!from || !to) {
    return res.status(400).json({ error: "Both 'from' and 'to' are required" });
  }

  if (from === to) {
    return res.json({
      path: [from],
      message: "You're already there! 🎯",
      steps: [],
    });
  }

  // Try to find direct path or reversed path
  const key1 = `${from}→${to}`;
  const key2 = `${to}→${from}`;

  let path = navigationPaths[key1] || (navigationPaths[key2] ? [...navigationPaths[key2]].reverse() : null);

  // If no predefined path, create a simple path
  if (!path) {
    path = [from, to];
  }

  // Build human-readable steps
  const steps = [];
  for (let i = 0; i < path.length - 1; i++) {
    const fromSection = mapSections.find((s) => s.id === path[i]);
    const toSection = mapSections.find((s) => s.id === path[i + 1]);
    if (fromSection && toSection) {
      steps.push({
        from: fromSection.name,
        to: toSection.name,
        fromIcon: fromSection.icon,
        toIcon: toSection.icon,
        instruction: `Walk from ${fromSection.name} ${fromSection.icon} to ${toSection.name} ${toSection.icon}`,
      });
    }
  }

  // Award points for visiting sections
  if (userId) {
    store.visitSection(userId, to);
  }

  const fromSection = mapSections.find((s) => s.id === from);
  const toSection = mapSections.find((s) => s.id === to);

  res.json({
    path,
    steps,
    message: `📍 Directions from ${fromSection?.name || from} to ${toSection?.name || to}`,
    estimatedTime: `${(path.length - 1) * 2} min walk`,
  });
});

// POST /api/navigation/visit – Record section visit
router.post("/visit", (req, res) => {
  const { userId, sectionId } = req.body;
  if (!userId || !sectionId) {
    return res.status(400).json({ error: "userId and sectionId are required" });
  }

  const result = store.visitSection(userId, sectionId);
  if (!result) return res.status(404).json({ error: "User not found" });

  const section = mapSections.find((s) => s.id === sectionId);

  res.json({
    success: true,
    message: result.newVisit
      ? `${section?.icon || "📍"} You visited ${section?.name || sectionId}! +20 points!`
      : `You've already visited ${section?.name || sectionId}.`,
    pointsEarned: result.pointsEarned,
    user: result.user,
  });
});

module.exports = router;
