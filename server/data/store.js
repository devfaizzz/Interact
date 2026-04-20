/**
 * =============================================
 *  INTERACT – In-Memory Data Store
 *  Simulates a database for users, checkins,
 *  points, and engagement data
 * =============================================
 */

const { v4: uuidv4 } = require("uuid");

// ── Users Store ───────────────────────────────
const users = [
  {
    id: "u1",
    name: "Aarav Kumar",
    email: "aarav@demo.com",
    avatar: "🧑‍💻",
    role: "attendee",
    points: 180,
    checkedIn: true,
    checkinTime: "2026-04-25T09:05:00",
    visitedSections: ["entrance", "registration", "main-stage", "hall-a"],
    questionsAsked: 5,
    qrCode: "INTERACT-U1-AARAV",
  },
  {
    id: "u2",
    name: "Meera Joshi",
    email: "meera@demo.com",
    avatar: "👩‍🎓",
    role: "attendee",
    points: 240,
    checkedIn: true,
    checkinTime: "2026-04-25T08:55:00",
    visitedSections: ["entrance", "registration", "main-stage", "hall-a", "hall-b", "food-court"],
    questionsAsked: 8,
    qrCode: "INTERACT-U2-MEERA",
  },
  {
    id: "u3",
    name: "Rohan Desai",
    email: "rohan@demo.com",
    avatar: "👨‍🔬",
    role: "attendee",
    points: 120,
    checkedIn: true,
    checkinTime: "2026-04-25T09:20:00",
    visitedSections: ["entrance", "registration", "food-court"],
    questionsAsked: 3,
    qrCode: "INTERACT-U3-ROHAN",
  },
  {
    id: "u4",
    name: "Ananya Singh",
    email: "ananya@demo.com",
    avatar: "👩‍💼",
    role: "attendee",
    points: 310,
    checkedIn: true,
    checkinTime: "2026-04-25T08:45:00",
    visitedSections: ["entrance", "registration", "main-stage", "hall-a", "hall-b", "workshop", "networking", "food-court"],
    questionsAsked: 12,
    qrCode: "INTERACT-U4-ANANYA",
  },
  {
    id: "u5",
    name: "Vikram Rao",
    email: "vikram@demo.com",
    avatar: "🧑‍🎨",
    role: "attendee",
    points: 90,
    checkedIn: false,
    checkinTime: null,
    visitedSections: [],
    questionsAsked: 0,
    qrCode: "INTERACT-U5-VIKRAM",
  },
  {
    id: "admin",
    name: "Admin User",
    email: "admin@interact.ai",
    avatar: "👨‍💼",
    role: "admin",
    points: 0,
    checkedIn: true,
    checkinTime: "2026-04-25T07:00:00",
    visitedSections: [],
    questionsAsked: 0,
    qrCode: "INTERACT-ADMIN",
  },
];

// ── Chat History Store ────────────────────────
const chatHistory = {};

// ── Engagement Logs ───────────────────────────
const engagementLogs = [
  { userId: "u1", action: "checkin", timestamp: "2026-04-25T09:05:00", points: 50 },
  { userId: "u1", action: "visit", section: "main-stage", timestamp: "2026-04-25T09:30:00", points: 20 },
  { userId: "u1", action: "visit", section: "hall-a", timestamp: "2026-04-25T10:00:00", points: 20 },
  { userId: "u1", action: "question", timestamp: "2026-04-25T10:15:00", points: 10 },
  { userId: "u2", action: "checkin", timestamp: "2026-04-25T08:55:00", points: 50 },
  { userId: "u2", action: "visit", section: "main-stage", timestamp: "2026-04-25T09:15:00", points: 20 },
  { userId: "u2", action: "visit", section: "hall-a", timestamp: "2026-04-25T10:30:00", points: 20 },
  { userId: "u2", action: "visit", section: "hall-b", timestamp: "2026-04-25T11:00:00", points: 20 },
  { userId: "u2", action: "visit", section: "food-court", timestamp: "2026-04-25T13:00:00", points: 20 },
  { userId: "u4", action: "checkin", timestamp: "2026-04-25T08:45:00", points: 50 },
  { userId: "u4", action: "visit", section: "main-stage", timestamp: "2026-04-25T09:10:00", points: 20 },
  { userId: "u4", action: "visit", section: "hall-a", timestamp: "2026-04-25T10:00:00", points: 20 },
  { userId: "u4", action: "visit", section: "hall-b", timestamp: "2026-04-25T11:30:00", points: 20 },
  { userId: "u4", action: "visit", section: "workshop", timestamp: "2026-04-25T14:00:00", points: 20 },
  { userId: "u4", action: "visit", section: "networking", timestamp: "2026-04-25T15:00:00", points: 20 },
  { userId: "u4", action: "visit", section: "food-court", timestamp: "2026-04-25T13:00:00", points: 20 },
];

// ── Helper Functions ──────────────────────────

/** Find user by ID */
function getUserById(id) {
  return users.find((u) => u.id === id);
}

/** Find user by email */
function getUserByEmail(email) {
  return users.find((u) => u.email === email);
}

/** Create a new user */
function createUser(name, email) {
  const id = `u${Date.now()}`;
  const newUser = {
    id,
    name,
    email,
    avatar: "🙂",
    role: "attendee",
    points: 0,
    checkedIn: false,
    checkinTime: null,
    visitedSections: [],
    questionsAsked: 0,
    qrCode: `INTERACT-${id.toUpperCase()}-${name.split(" ")[0].toUpperCase()}`,
  };
  users.push(newUser);
  return newUser;
}

/** Check in a user (earn 50 points) */
function checkinUser(userId) {
  const user = getUserById(userId);
  if (!user) return null;
  if (user.checkedIn) return { alreadyCheckedIn: true, user };

  user.checkedIn = true;
  user.checkinTime = new Date().toISOString();
  user.points += 50;

  engagementLogs.push({
    userId,
    action: "checkin",
    timestamp: user.checkinTime,
    points: 50,
  });

  return { alreadyCheckedIn: false, user };
}

/** Visit a section (earn 20 points if new) */
function visitSection(userId, sectionId) {
  const user = getUserById(userId);
  if (!user) return null;

  const alreadyVisited = user.visitedSections.includes(sectionId);
  if (!alreadyVisited) {
    user.visitedSections.push(sectionId);
    user.points += 20;
    engagementLogs.push({
      userId,
      action: "visit",
      section: sectionId,
      timestamp: new Date().toISOString(),
      points: 20,
    });
  }

  return { newVisit: !alreadyVisited, user, pointsEarned: alreadyVisited ? 0 : 20 };
}

/** Record a question asked (earn 10 points) */
function recordQuestion(userId) {
  const user = getUserById(userId);
  if (!user) return null;

  user.questionsAsked += 1;
  user.points += 10;

  engagementLogs.push({
    userId,
    action: "question",
    timestamp: new Date().toISOString(),
    points: 10,
  });

  return user;
}

/** Get leaderboard (sorted by points, top N) */
function getLeaderboard(limit = 10) {
  return users
    .filter((u) => u.role === "attendee")
    .sort((a, b) => b.points - a.points)
    .slice(0, limit)
    .map((u, i) => ({
      rank: i + 1,
      id: u.id,
      name: u.name,
      avatar: u.avatar,
      points: u.points,
      sectionsVisited: u.visitedSections.length,
      questionsAsked: u.questionsAsked,
    }));
}

/** Get admin stats */
function getAdminStats() {
  const attendees = users.filter((u) => u.role === "attendee");
  const checkedIn = attendees.filter((u) => u.checkedIn);
  const totalPoints = attendees.reduce((sum, u) => sum + u.points, 0);
  const totalQuestions = attendees.reduce((sum, u) => sum + u.questionsAsked, 0);
  const totalVisits = attendees.reduce((sum, u) => sum + u.visitedSections.length, 0);

  return {
    totalUsers: attendees.length,
    checkedInUsers: checkedIn.length,
    checkinRate: Math.round((checkedIn.length / attendees.length) * 100),
    totalPoints,
    averagePoints: Math.round(totalPoints / attendees.length),
    totalQuestions,
    totalSectionVisits: totalVisits,
    averageSectionsPerUser: (totalVisits / attendees.length).toFixed(1),
    engagementLogs: engagementLogs.slice(-20),
  };
}

/** Get all attendees for admin */
function getAllAttendees() {
  return users
    .filter((u) => u.role === "attendee")
    .map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      avatar: u.avatar,
      points: u.points,
      checkedIn: u.checkedIn,
      checkinTime: u.checkinTime,
      visitedSections: u.visitedSections,
      questionsAsked: u.questionsAsked,
    }));
}

module.exports = {
  users,
  chatHistory,
  engagementLogs,
  getUserById,
  getUserByEmail,
  createUser,
  checkinUser,
  visitSection,
  recordQuestion,
  getLeaderboard,
  getAdminStats,
  getAllAttendees,
};
