/**
 * =============================================
 *  INTERACT – Event Data Configuration
 *  All event details, schedule, map, and speakers
 * =============================================
 */

const eventInfo = {
  name: "TechVerse 2026",
  tagline: "Where Innovation Meets Experience",
  date: "April 25-27, 2026",
  venue: "Grand Convention Center, Mumbai",
  organizer: "Interact Events Inc.",
  website: "https://techverse2026.interact.ai",
};

// ── Schedule ──────────────────────────────────
const schedule = [
  {
    id: "s1",
    time: "09:00 AM",
    title: "Opening Ceremony",
    location: "Main Stage",
    speaker: "Dr. Anika Sharma",
    description: "Welcome keynote and event overview",
    day: 1,
  },
  {
    id: "s2",
    time: "10:00 AM",
    title: "The Future of AI in Events",
    location: "Hall A",
    speaker: "Rajesh Patel",
    description: "How AI is transforming the event industry",
    day: 1,
  },
  {
    id: "s3",
    time: "11:30 AM",
    title: "Hands-on: Building Smart Assistants",
    location: "Workshop Zone",
    speaker: "Priya Menon",
    description: "Interactive workshop on building AI chatbots",
    day: 1,
  },
  {
    id: "s4",
    time: "01:00 PM",
    title: "Lunch & Networking",
    location: "Food Court",
    speaker: null,
    description: "Enjoy curated meals and network with peers",
    day: 1,
  },
  {
    id: "s5",
    time: "02:00 PM",
    title: "AR/VR in Physical Spaces",
    location: "Hall B",
    speaker: "Karan Mehta",
    description: "Immersive technologies for event experiences",
    day: 1,
  },
  {
    id: "s6",
    time: "03:30 PM",
    title: "Panel: Smart Cities & Events",
    location: "Main Stage",
    speaker: "Panel Discussion",
    description: "Industry leaders discuss the future of smart events",
    day: 1,
  },
  {
    id: "s7",
    time: "05:00 PM",
    title: "Closing Keynote – Day 1",
    location: "Main Stage",
    speaker: "Dr. Anika Sharma",
    description: "Day 1 wrap-up and preview of Day 2",
    day: 1,
  },
  {
    id: "s8",
    time: "09:30 AM",
    title: "IoT & Event Management",
    location: "Hall A",
    speaker: "Sneha Gupta",
    description: "Connected devices for seamless event ops",
    day: 2,
  },
  {
    id: "s9",
    time: "11:00 AM",
    title: "Gamification in Events",
    location: "Hall B",
    speaker: "Arjun Nair",
    description: "Engaging attendees through game mechanics",
    day: 2,
  },
  {
    id: "s10",
    time: "02:00 PM",
    title: "Grand Finale & Awards",
    location: "Main Stage",
    speaker: "Dr. Anika Sharma",
    description: "Closing ceremony and award distribution",
    day: 2,
  },
];

// ── Venue Map Sections ────────────────────────
const mapSections = [
  { id: "entrance", name: "Entrance", x: 50, y: 400, icon: "🚪", color: "#7c3aed" },
  { id: "registration", name: "Registration", x: 180, y: 400, icon: "📋", color: "#06b6d4" },
  { id: "main-stage", name: "Main Stage", x: 350, y: 200, icon: "🎤", color: "#f59e0b" },
  { id: "hall-a", name: "Hall A", x: 180, y: 120, icon: "🏛️", color: "#10b981" },
  { id: "hall-b", name: "Hall B", x: 520, y: 120, icon: "🏛️", color: "#ec4899" },
  { id: "workshop", name: "Workshop Zone", x: 520, y: 300, icon: "🔧", color: "#8b5cf6" },
  { id: "food-court", name: "Food Court", x: 350, y: 420, icon: "🍔", color: "#ef4444" },
  { id: "networking", name: "Networking Zone", x: 180, y: 260, icon: "🤝", color: "#14b8a6" },
  { id: "exit", name: "Exit", x: 650, y: 400, icon: "🚶", color: "#6366f1" },
];

// ── Navigation Paths ──────────────────────────
const navigationPaths = {
  "entrance→registration": ["entrance", "registration"],
  "entrance→main-stage": ["entrance", "registration", "food-court", "main-stage"],
  "entrance→hall-a": ["entrance", "registration", "networking", "hall-a"],
  "entrance→hall-b": ["entrance", "registration", "food-court", "main-stage", "hall-b"],
  "entrance→food-court": ["entrance", "registration", "food-court"],
  "registration→main-stage": ["registration", "food-court", "main-stage"],
  "registration→hall-a": ["registration", "networking", "hall-a"],
  "registration→hall-b": ["registration", "food-court", "main-stage", "hall-b"],
  "main-stage→hall-a": ["main-stage", "networking", "hall-a"],
  "main-stage→hall-b": ["main-stage", "hall-b"],
  "main-stage→food-court": ["main-stage", "food-court"],
  "main-stage→workshop": ["main-stage", "hall-b", "workshop"],
  "hall-a→hall-b": ["hall-a", "networking", "main-stage", "hall-b"],
  "hall-a→networking": ["hall-a", "networking"],
  "hall-b→workshop": ["hall-b", "workshop"],
  "food-court→exit": ["food-court", "main-stage", "hall-b", "workshop", "exit"],
  "workshop→exit": ["workshop", "exit"],
  "hall-b→exit": ["hall-b", "workshop", "exit"],
};

// ── Speakers ──────────────────────────────────
const speakers = [
  {
    id: "sp1",
    name: "Dr. Anika Sharma",
    role: "Chief Innovation Officer",
    company: "TechVerse Global",
    avatar: "👩‍💼",
    bio: "Leading AI researcher with 15+ years in event tech",
  },
  {
    id: "sp2",
    name: "Rajesh Patel",
    role: "AI Lead",
    company: "EventMind Labs",
    avatar: "👨‍💻",
    bio: "Pioneer in AI-driven event orchestration systems",
  },
  {
    id: "sp3",
    name: "Priya Menon",
    role: "Workshop Director",
    company: "CodeCraft Academy",
    avatar: "👩‍🏫",
    bio: "Passionate educator specializing in conversational AI",
  },
  {
    id: "sp4",
    name: "Karan Mehta",
    role: "XR Architect",
    company: "ImmerseTech",
    avatar: "🧑‍🎨",
    bio: "Building bridges between physical and digital spaces",
  },
  {
    id: "sp5",
    name: "Sneha Gupta",
    role: "IoT Specialist",
    company: "ConnectSphere",
    avatar: "👩‍🔬",
    bio: "Expert in IoT solutions for large-scale events",
  },
  {
    id: "sp6",
    name: "Arjun Nair",
    role: "Gamification Designer",
    company: "PlayLogic Studios",
    avatar: "🎮",
    bio: "Designing engagement systems that captivate audiences",
  },
];

// ── Build Gemini system prompt with event context ──
function getSystemPrompt() {
  return `You are "Interact AI", the smart AI assistant for the event "${eventInfo.name}" happening on ${eventInfo.date} at ${eventInfo.venue}.

Your personality: Friendly, helpful, concise, and enthusiastic about the event. You use emojis occasionally to be engaging.

EVENT INFORMATION:
- Event: ${eventInfo.name} – ${eventInfo.tagline}
- Date: ${eventInfo.date}
- Venue: ${eventInfo.venue}
- Organizer: ${eventInfo.organizer}

SCHEDULE:
${schedule.map((s) => `- ${s.time} (Day ${s.day}): "${s.title}" at ${s.location}${s.speaker ? ` by ${s.speaker}` : ""} – ${s.description}`).join("\n")}

VENUE MAP SECTIONS:
${mapSections.map((s) => `- ${s.name} (${s.icon})`).join("\n")}

SPEAKERS:
${speakers.map((s) => `- ${s.name} – ${s.role} at ${s.company}: ${s.bio}`).join("\n")}

NAVIGATION HELP:
You can help users navigate between sections. The venue has: Entrance, Registration, Main Stage, Hall A, Hall B, Workshop Zone, Food Court, Networking Zone, and Exit.

RULES:
1. Only answer questions related to this event. If asked about something unrelated, politely redirect.
2. Be concise – keep answers under 3 sentences unless the user asks for details.
3. If you don't know something, say "I'll connect you with our event team for that!"
4. Always be positive and welcoming.
5. When giving directions, mention the sections they'll pass through.`;
}

module.exports = {
  eventInfo,
  schedule,
  mapSections,
  navigationPaths,
  speakers,
  getSystemPrompt,
};
