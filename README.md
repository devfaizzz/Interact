# ✦ Interact – Smart Event AI Platform

> **AI-powered interactive physical event experience platform**  
> Navigate. Engage. Experience. 🚀

![Version](https://img.shields.io/badge/version-1.0.0-purple)
![Tech](https://img.shields.io/badge/React-18-blue)
![AI](https://img.shields.io/badge/Gemini_AI-Powered-green)

---

## 🎯 What is Interact?

**Interact** is a comprehensive Smart Event Experience Platform that enhances user engagement, navigation, and interaction at physical events using AI. It combines an intelligent AI assistant (powered by Google Gemini), smart venue navigation, QR-based check-in, and gamification into a single beautiful platform.

Built for **TechVerse 2026** – a fictional tech conference to demonstrate the platform's capabilities.

---

## ✨ Features

### 1. 🤖 AI Event Assistant
- Natural language chat powered by **Google Gemini**
- Voice input support (Web Speech API)
- Context-aware responses about the event
- Intelligent fallback when API is unavailable

### 2. 🗺️ Smart Navigation
- Interactive SVG venue map
- Pathfinding between sections
- Visual route display with step-by-step directions
- Section visit tracking

### 3. 📱 QR Check-in System
- Unique QR code for each attendee
- Simulated QR scanning
- Manual code entry option
- Points reward on check-in

### 4. 🏆 Gamification
- Points for: checking in (+50), visiting sections (+20), asking AI (+10)
- Animated leaderboard with podium
- Real-time rank tracking

### 5. ⚙️ Admin Dashboard
- Real-time engagement statistics
- User management table
- Activity feed
- Visual analytics

---

## 🛠️ Tech Stack

| Layer     | Technology               |
|-----------|--------------------------|
| Frontend  | React 18 + Vite          |
| Backend   | Node.js + Express        |
| AI Engine | Google Gemini 2.0 Flash  |
| Styling   | CSS (Glassmorphism)      |
| Icons     | Lucide React             |
| QR        | qrcode.react             |
| Database  | In-memory JSON store     |

---

## 📁 Folder Structure

```
promptWars/
├── client/                  # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   └── Toast.jsx
│   │   ├── context/         # React Context
│   │   │   └── AuthContext.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Chat.jsx
│   │   │   ├── Navigation.jsx
│   │   │   ├── CheckIn.jsx
│   │   │   ├── Leaderboard.jsx
│   │   │   └── Admin.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── server/                  # Express Backend
│   ├── data/
│   │   ├── eventData.js     # Event configuration
│   │   └── store.js         # In-memory database
│   ├── routes/
│   │   ├── auth.js
│   │   ├── chat.js
│   │   ├── checkin.js
│   │   ├── navigation.js
│   │   ├── leaderboard.js
│   │   └── admin.js
│   ├── server.js
│   ├── .env
│   └── package.json
└── README.md
```

---

## 🚀 Setup & Run

### Prerequisites
- **Node.js** v18+ installed
- (Optional) Google Gemini API key

### 1. Clone & Install

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Configure Gemini API (Optional)

Edit `server/.env`:
```env
GEMINI_API_KEY=your_actual_gemini_api_key
PORT=5000
```

> 💡 The app works without an API key using intelligent fallback responses!

### 3. Start the Application

**Terminal 1 – Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 – Frontend:**
```bash
cd client
npm run dev
```

### 4. Open in Browser
Visit **http://localhost:3000**

---

## 🔐 Demo Accounts

| User        | Email              | Role     |
|-------------|--------------------|----------|
| Aarav Kumar | aarav@demo.com     | Attendee |
| Ananya Singh| ananya@demo.com    | Attendee |
| Admin User  | admin@interact.ai  | Admin    |

---

## 📸 UI Pages

1. **Home Page** – Hero with glassmorphism login
2. **Dashboard** – Stats, schedule, check-in status
3. **AI Chat** – Full chat interface with voice
4. **Navigation** – Interactive SVG venue map
5. **Check-in** – QR code generation & scanning
6. **Leaderboard** – Podium + rankings table
7. **Admin Panel** – Stats, users, activity feed

---

## 🎨 Design

- **Dark glassmorphism** theme
- **Space Grotesk** (display) + **Caveat** (handwriting) fonts
- Gradient accents (purple → cyan / amber → rose)
- Smooth micro-animations
- Responsive design (mobile-friendly)

---

## 📄 License

MIT License – Built with ❤️ for hackathons.
