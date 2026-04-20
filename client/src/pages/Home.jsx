/**
 * =============================================
 *  INTERACT – Home Page
 *  Landing page with login/register + hero
 * =============================================
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Toast";

export default function Home() {
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const [mode, setMode] = useState("login"); // login | register
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  // If already logged in, show welcome
  if (user) {
    return (
      <div className="home-page">
        <div className="hero-section">
          <div className="hero-content container">
            <div className="hero-badge animate-fade-in">
              <span>✨</span> Welcome Back
            </div>
            <h1 className="hero-title animate-fade-in-up delay-1">
              <span className="title-bold">Inter</span>
              <span className="title-script">act</span>
            </h1>
            <p className="hero-subtitle animate-fade-in-up delay-2">
              Hey {user.name}! Ready to explore? 🚀
            </p>
            <div className="hero-actions animate-fade-in-up delay-3">
              <button className="btn btn-primary btn-lg" onClick={() => navigate("/dashboard")}>
                Go to Dashboard →
              </button>
              <button className="btn btn-secondary btn-lg" onClick={() => navigate("/chat")}>
                🤖 Ask AI
              </button>
            </div>
          </div>
          <HeroVisual />
        </div>
        <FeaturesSection />
        <style>{homeStyles}</style>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "login") {
        await login(email);
        toast("Welcome back! 🎉", "success");
      } else {
        await register(name, email);
        toast("Account created! Welcome to Interact! 🎉", "success");
      }
      navigate("/dashboard");
    } catch (err) {
      toast(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content container">
          <div className="hero-badge animate-fade-in">
            <span>✨</span> AI-Powered Event Experience
          </div>
          <h1 className="hero-title animate-fade-in-up delay-1">
            <span className="title-bold">Inter</span>
            <span className="title-script">act</span>
          </h1>
          <p className="hero-tagline animate-fade-in-up delay-2">
            smart event AI
          </p>
          <p className="hero-subtitle animate-fade-in-up delay-3">
            Navigate. Engage. Experience. Your AI-powered companion for <br />
            unforgettable physical events.
          </p>

          {/* Auth Form */}
          <div className="auth-card glass-card animate-fade-in-up delay-4">
            <div className="auth-tabs">
              <button
                className={`auth-tab ${mode === "login" ? "active" : ""}`}
                onClick={() => setMode("login")}
              >
                Sign In
              </button>
              <button
                className={`auth-tab ${mode === "register" ? "active" : ""}`}
                onClick={() => setMode("register")}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              {mode === "register" && (
                <input
                  type="text"
                  className="input-field"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              )}
              <input
                type="email"
                className="input-field"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
                style={{ width: "100%" }}
              >
                {loading ? "..." : mode === "login" ? "Enter Event →" : "Join Event →"}
              </button>
            </form>

            <div className="demo-accounts">
              <p>Quick Demo Logins:</p>
              <div className="demo-buttons">
                {[
                  { email: "aarav@demo.com", label: "🧑‍💻 Aarav" },
                  { email: "ananya@demo.com", label: "👩‍💼 Ananya" },
                  { email: "admin@interact.ai", label: "⚙️ Admin" },
                ].map((demo) => (
                  <button
                    key={demo.email}
                    className="demo-btn"
                    onClick={() => {
                      setEmail(demo.email);
                      setMode("login");
                    }}
                  >
                    {demo.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        <HeroVisual />
      </div>

      <FeaturesSection />
      <style>{homeStyles}</style>
    </div>
  );
}

/* ── Hero Visual (floating cards) ──────────── */
function HeroVisual() {
  return (
    <div className="hero-visual">
      <div className="floating-card fc-1 animate-float" style={{ animationDelay: "0s" }}>
        <span className="fc-icon">🤖</span>
        <span className="fc-label">AI Assistant</span>
      </div>
      <div className="floating-card fc-2 animate-float" style={{ animationDelay: "0.5s" }}>
        <span className="fc-icon">🗺️</span>
        <span className="fc-label">Smart Navigation</span>
      </div>
      <div className="floating-card fc-3 animate-float" style={{ animationDelay: "1s" }}>
        <span className="fc-icon">📱</span>
        <span className="fc-label">QR Check-in</span>
      </div>
      <div className="floating-card fc-4 animate-float" style={{ animationDelay: "1.5s" }}>
        <span className="fc-icon">🏆</span>
        <span className="fc-label">Gamification</span>
      </div>
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
    </div>
  );
}

/* ── Features Grid ─────────────────────────── */
function FeaturesSection() {
  const features = [
    {
      icon: "🤖",
      title: "AI Event Assistant",
      desc: "Ask anything about the event — schedules, locations, speakers. Powered by Google Gemini.",
      color: "#8b5cf6",
    },
    {
      icon: "🗺️",
      title: "Smart Navigation",
      desc: "Interactive venue map with real-time pathfinding between halls, stages, and zones.",
      color: "#06b6d4",
    },
    {
      icon: "📱",
      title: "QR Check-in",
      desc: "Generate your unique QR code and check in instantly at the event entrance.",
      color: "#10b981",
    },
    {
      icon: "🏆",
      title: "Gamification",
      desc: "Earn points by exploring, asking questions, and engaging. Climb the leaderboard!",
      color: "#f59e0b",
    },
    {
      icon: "📊",
      title: "Admin Dashboard",
      desc: "Real-time analytics on attendance, engagement, and user activity.",
      color: "#f43f5e",
    },
    {
      icon: "⚡",
      title: "Instant & Lightweight",
      desc: "No heavy downloads. Fast, responsive, and works beautifully on any device.",
      color: "#6366f1",
    },
  ];

  return (
    <section className="features-section">
      <div className="container">
        <h2 className="section-title" style={{ textAlign: "center" }}>
          Everything You Need
        </h2>
        <p className="section-subtitle" style={{ textAlign: "center" }}>
          One platform to transform your event experience
        </p>
        <div className="features-grid">
          {features.map((f, i) => (
            <div
              key={i}
              className="feature-card glass-card animate-fade-in-up"
              style={{ animationDelay: `${i * 0.1}s`, opacity: 0 }}
            >
              <div
                className="feature-icon"
                style={{ background: `${f.color}15`, borderColor: `${f.color}30` }}
              >
                {f.icon}
              </div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Styles ─────────────────────────────────── */
const homeStyles = `
  .home-page {
    min-height: 100vh;
  }

  /* Hero Section */
  .hero-section {
    min-height: calc(100vh - 70px);
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
    padding: 60px 0;
  }

  .hero-content {
    position: relative;
    z-index: 2;
    text-align: center;
    max-width: 650px;
    margin: 0 auto;
  }

  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 20px;
    background: rgba(139, 92, 246, 0.1);
    border: 1px solid rgba(139, 92, 246, 0.2);
    border-radius: var(--radius-full);
    font-size: 0.85rem;
    font-weight: 500;
    color: var(--accent-purple);
    margin-bottom: 24px;
  }

  .hero-title {
    font-size: 5rem;
    line-height: 1;
    margin-bottom: 4px;
    letter-spacing: -2px;
  }

  .title-bold {
    font-family: var(--font-display);
    font-weight: 700;
    color: #ffffff;
  }

  .title-script {
    font-family: var(--font-handwriting);
    font-weight: 700;
    font-size: 5.5rem;
    color: #8b5cf6;
    position: relative;
    top: 4px;
  }

  .hero-tagline {
    font-family: var(--font-handwriting);
    font-size: 1.5rem;
    color: var(--accent-amber);
    margin-bottom: 16px;
  }

  .hero-subtitle {
    font-size: 1.1rem;
    color: var(--text-secondary);
    margin-bottom: 40px;
    line-height: 1.7;
  }

  .hero-actions {
    display: flex;
    gap: 16px;
    justify-content: center;
    flex-wrap: wrap;
  }

  /* Auth Card */
  .auth-card {
    max-width: 400px;
    margin: 0 auto;
    padding: 32px;
    text-align: left;
  }

  .auth-tabs {
    display: flex;
    gap: 0;
    margin-bottom: 24px;
    background: rgba(255, 255, 255, 0.04);
    border-radius: var(--radius-md);
    padding: 4px;
  }

  .auth-tab {
    flex: 1;
    padding: 10px;
    background: none;
    color: var(--text-muted);
    font-weight: 600;
    font-size: 0.9rem;
    border-radius: var(--radius-sm);
    transition: all var(--transition-base);
  }

  .auth-tab.active {
    background: var(--gradient-primary);
    color: white;
  }

  .auth-form {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .demo-accounts {
    margin-top: 20px;
    text-align: center;
  }

  .demo-accounts p {
    font-size: 0.8rem;
    color: var(--text-muted);
    margin-bottom: 10px;
  }

  .demo-buttons {
    display: flex;
    gap: 8px;
    justify-content: center;
    flex-wrap: wrap;
  }

  .demo-btn {
    padding: 6px 14px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid var(--border-glass);
    border-radius: var(--radius-full);
    color: var(--text-secondary);
    font-size: 0.8rem;
    transition: all var(--transition-base);
  }

  .demo-btn:hover {
    background: rgba(139, 92, 246, 0.15);
    border-color: rgba(139, 92, 246, 0.3);
    color: var(--text-primary);
  }

  /* Hero Visual */
  .hero-visual {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 1;
  }

  .floating-card {
    position: absolute;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px 20px;
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: var(--radius-md);
    font-size: 0.85rem;
    font-weight: 500;
    color: var(--text-secondary);
    box-shadow: var(--shadow-card);
  }

  .fc-icon {
    font-size: 1.3rem;
  }

  .fc-1 { top: 15%; left: 5%; }
  .fc-2 { top: 25%; right: 5%; }
  .fc-3 { bottom: 30%; left: 8%; }
  .fc-4 { bottom: 20%; right: 8%; }

  .orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.4;
  }

  .orb-1 {
    width: 300px;
    height: 300px;
    background: rgba(139, 92, 246, 0.3);
    top: 10%;
    left: 10%;
  }

  .orb-2 {
    width: 250px;
    height: 250px;
    background: rgba(6, 182, 212, 0.2);
    bottom: 20%;
    right: 10%;
  }

  .orb-3 {
    width: 200px;
    height: 200px;
    background: rgba(245, 158, 11, 0.15);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }

  /* Features Section */
  .features-section {
    padding: 80px 0;
    position: relative;
  }

  .features-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  .feature-card {
    padding: 32px;
    text-align: left;
  }

  .feature-icon {
    width: 56px;
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.6rem;
    border-radius: var(--radius-md);
    border: 1px solid;
    margin-bottom: 16px;
  }

  .feature-title {
    font-family: var(--font-display);
    font-size: 1.1rem;
    font-weight: 600;
    margin-bottom: 8px;
  }

  .feature-desc {
    font-size: 0.9rem;
    color: var(--text-secondary);
    line-height: 1.6;
  }

  @media (max-width: 768px) {
    .hero-title {
      font-size: 3rem;
    }
    .title-script {
      font-size: 3.5rem;
    }
    .features-grid {
      grid-template-columns: 1fr;
    }
    .floating-card {
      display: none;
    }
  }
`;
