/**
 * =============================================
 *  INTERACT – AI Chat Routes
 *  Powered by Google Gemini API
 *  With retry logic, model fallback & caching
 * =============================================
 */

const express = require("express");
const router = express.Router();
const { GoogleGenerativeAI } = require("@google/generative-ai");
const { getSystemPrompt } = require("../data/eventData");
const store = require("../data/store");

// ── Response cache to avoid repeated API calls ──
const responseCache = new Map();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

// ── Model fallback chain (try cheaper models first) ──
const MODEL_CHAIN = [
  "gemini-3-flash-preview",
  "gemini-2.0-flash-lite",
  "gemini-2.0-flash",
  "gemini-1.5-flash",
];

/**
 * Sleep helper for retry delays
 */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Try to generate content with retry and model fallback
 */
async function generateWithRetry(apiKey, message, maxRetries = 2) {
  const genAI = new GoogleGenerativeAI(apiKey);
  const systemPrompt = getCompactSystemPrompt();

  for (const modelName of MODEL_CHAIN) {
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        console.log(`[Gemini] Trying ${modelName} (attempt ${attempt + 1})`);

        const model = genAI.getGenerativeModel({
          model: modelName,
          systemInstruction: systemPrompt,
        });

        const result = await model.generateContent(message);
        const reply = result.response.text();

        console.log(`[Gemini] ✅ Success with ${modelName}`);
        return { reply, model: modelName };
      } catch (err) {
        const is429 = err.message?.includes("429") || err.status === 429;
        const is404 = err.message?.includes("404") || err.status === 404;

        // If model not found, skip to next model
        if (is404) {
          console.log(`[Gemini] Model ${modelName} not available, trying next...`);
          break;
        }

        // If rate limited, wait and retry
        if (is429 && attempt < maxRetries) {
          const waitTime = Math.pow(2, attempt + 1) * 1000 + Math.random() * 1000;
          console.log(`[Gemini] Rate limited on ${modelName}, waiting ${Math.round(waitTime / 1000)}s...`);
          await sleep(waitTime);
          continue;
        }

        // If last attempt on this model, try next model
        if (attempt === maxRetries) {
          console.log(`[Gemini] All retries exhausted for ${modelName}, trying next model...`);
          break;
        }

        throw err;
      }
    }
  }

  // All models failed
  return null;
}

// POST /api/chat – Send message to AI assistant
router.post("/", async (req, res) => {
  const { message, userId } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  try {
    // Award points for asking a question
    if (userId) {
      store.recordQuestion(userId);
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // If no API key, use fallback responses
    if (!apiKey || apiKey === "your_gemini_api_key_here") {
      const fallback = getFallbackResponse(message);
      return res.json({
        reply: fallback,
        pointsEarned: 10,
        source: "fallback",
      });
    }

    // Check cache first
    const cacheKey = message.trim().toLowerCase();
    const cached = responseCache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      console.log("[Gemini] Cache hit for:", cacheKey.substring(0, 30));
      return res.json({
        reply: cached.reply,
        pointsEarned: 10,
        source: "gemini (cached)",
      });
    }

    // Try Gemini API with retry and model fallback
    const result = await generateWithRetry(apiKey, message);

    if (result) {
      // Cache the response
      responseCache.set(cacheKey, {
        reply: result.reply,
        timestamp: Date.now(),
      });

      return res.json({
        reply: result.reply,
        pointsEarned: 10,
        source: `gemini (${result.model})`,
      });
    }

    // All models failed — use intelligent fallback
    console.log("[Gemini] All models failed, using fallback");
    const fallback = getFallbackResponse(message);
    res.json({
      reply: fallback,
      pointsEarned: 10,
      source: "fallback",
    });
  } catch (err) {
    console.error("Chat Error:", err.message);
    const fallback = getFallbackResponse(message);
    res.json({
      reply: fallback,
      pointsEarned: 10,
      source: "fallback",
    });
  }
});

/**
 * Compact system prompt — uses fewer tokens to stay within free tier limits
 */
function getCompactSystemPrompt() {
  return `You are "Interact AI", the assistant for TechVerse 2026 (Apr 25-27, Grand Convention Center, Mumbai).
Be friendly, concise, use emojis. Only answer event-related questions.

SCHEDULE (Day 1):
9AM Opening Ceremony - Main Stage - Dr. Anika Sharma
10AM Future of AI - Hall A - Rajesh Patel
11:30AM Smart Assistants Workshop - Workshop Zone - Priya Menon
1PM Lunch - Food Court
2PM AR/VR in Physical Spaces - Hall B - Karan Mehta
3:30PM Panel: Smart Cities - Main Stage
5PM Closing Keynote - Main Stage

Day 2: 9:30AM IoT (Hall A), 11AM Gamification (Hall B), 2PM Grand Finale (Main Stage)

VENUE: Entrance → Registration → Food Court → Main Stage (center) → Hall A (left) → Hall B (right) → Workshop Zone → Networking Zone → Exit

SPEAKERS: Dr. Anika Sharma (CIO), Rajesh Patel (AI Lead), Priya Menon (Workshop Dir), Karan Mehta (XR Architect), Sneha Gupta (IoT), Arjun Nair (Gamification)

WiFi: TechVerse2026 / innovate2026
Points: Check-in +50, Visit section +20, Ask AI +10

Keep answers under 3 sentences unless asked for details.`;
}

/**
 * Intelligent fallback responses when Gemini is unavailable
 */
function getFallbackResponse(message) {
  const msg = message.toLowerCase();

  if (msg.includes("hall a") || msg.includes("hall-a")) {
    return "🏛️ Hall A is located on the left side of the venue, past the Networking Zone. Currently hosting AI and IoT sessions. From the entrance, go through Registration → Networking Zone → Hall A.";
  }
  if (msg.includes("hall b") || msg.includes("hall-b")) {
    return "🏛️ Hall B is on the right side, near the Workshop Zone. It's hosting AR/VR and Gamification sessions. Head from Main Stage → Hall B.";
  }
  if (msg.includes("main stage") || msg.includes("stage")) {
    return "🎤 The Main Stage is at the center of the venue! It's where our keynotes and panel discussions happen. From Registration, go through the Food Court area to reach it.";
  }
  if (msg.includes("food") || msg.includes("lunch") || msg.includes("eat")) {
    return "🍔 The Food Court is located centrally, between Registration and the Main Stage. Lunch is served from 1:00 PM - 2:00 PM. Enjoy curated meals and networking!";
  }
  if (msg.includes("next session") || msg.includes("what's next") || msg.includes("upcoming")) {
    return "📅 Check the schedule on your dashboard! The next sessions rotate between Hall A, Hall B, and the Main Stage. The Workshop Zone also has hands-on sessions throughout the day.";
  }
  if (msg.includes("schedule") || msg.includes("agenda") || msg.includes("program")) {
    return "📋 Here's today's key sessions:\n• 9:00 AM - Opening Ceremony (Main Stage)\n• 10:00 AM - Future of AI (Hall A)\n• 11:30 AM - Smart Assistants Workshop\n• 1:00 PM - Lunch (Food Court)\n• 2:00 PM - AR/VR Session (Hall B)\n• 3:30 PM - Panel Discussion (Main Stage)\n• 5:00 PM - Closing Keynote";
  }
  if (msg.includes("speaker") || msg.includes("who is")) {
    return "🎙️ Our amazing speakers include:\n• Dr. Anika Sharma (Chief Innovation Officer)\n• Rajesh Patel (AI Lead)\n• Priya Menon (Workshop Director)\n• Karan Mehta (XR Architect)\n• Sneha Gupta (IoT Specialist)\n• Arjun Nair (Gamification Designer)";
  }
  if (msg.includes("wifi") || msg.includes("internet")) {
    return "📶 Free WiFi is available throughout the venue! Network: TechVerse2026 | Password: innovate2026";
  }
  if (msg.includes("workshop")) {
    return "🔧 The Workshop Zone is on the right side of the venue, near Hall B. Priya Menon's hands-on session on building Smart Assistants is at 11:30 AM!";
  }
  if (msg.includes("exit") || msg.includes("leave")) {
    return "🚶 The Exit is located on the far right of the venue, past the Workshop Zone. From the Main Stage: go through Hall B → Workshop → Exit.";
  }
  if (msg.includes("parking") || msg.includes("car")) {
    return "🅿️ Parking is available in the basement (B1 & B2) and the open lot behind the venue. Valet parking is available at the main entrance.";
  }
  if (msg.includes("help") || msg.includes("what can you do")) {
    return "🤖 I'm Interact AI! I can help you with:\n• 📍 Finding locations (halls, stages, exits)\n• 📅 Event schedule & sessions\n• 🎙️ Speaker information\n• 🗺️ Navigation between areas\n• 🍔 Food & amenities info\nJust ask me anything about the event!";
  }
  if (msg.includes("hello") || msg.includes("hi") || msg.includes("hey")) {
    return "👋 Hey there! Welcome to TechVerse 2026! I'm Interact AI, your smart event assistant. How can I help you today? Ask me about sessions, navigation, speakers, or anything else!";
  }
  if (msg.includes("thanks") || msg.includes("thank you")) {
    return "😊 You're welcome! Enjoy the event. Feel free to ask me anything anytime! 🎉";
  }
  if (msg.includes("registration") || msg.includes("register")) {
    return "📋 The Registration desk is right after the Entrance, on the left. Pick up your badge, event kit, and get your QR code for check-ins!";
  }
  if (msg.includes("networking")) {
    return "🤝 The Networking Zone is between Registration and Hall A. It's a great space to connect with fellow attendees, exchange ideas, and make new contacts!";
  }
  if (msg.includes("points") || msg.includes("score") || msg.includes("gamification")) {
    return "🎮 Earn points by:\n• ✅ Checking in: 50 pts\n• 📍 Visiting sections: 20 pts each\n• 💬 Asking AI questions: 10 pts each\nCheck the Leaderboard to see your ranking!";
  }

  return "🤖 Great question! At TechVerse 2026, there's so much to explore. I can help you with navigation, schedules, speaker info, and more. What would you like to know specifically?";
}

module.exports = router;
