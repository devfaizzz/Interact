import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export default function Leaderboard() {
  const { user } = useAuth();
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/leaderboard?limit=20")
      .then((r) => r.json())
      .then((data) => { setLeaderboard(data.leaderboard || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const getRankIcon = (r) => r === 1 ? "🥇" : r === 2 ? "🥈" : r === 3 ? "🥉" : `#${r}`;

  if (loading) return <div className="loading-container"><div className="spinner" /></div>;

  return (
    <div className="lb-page">
      <div className="container page-wrapper">
        <div className="page-header animate-fade-in-up">
          <h1>🏆 Leaderboard</h1>
          <p>Top participants at TechVerse 2026</p>
        </div>

        {leaderboard.length >= 3 && (
          <div style={styles.podium}>
            <PodiumCard entry={leaderboard[1]} medal="🥈" height={85} />
            <PodiumCard entry={leaderboard[0]} medal="🥇" height={120} isFirst />
            <PodiumCard entry={leaderboard[2]} medal="🥉" height={60} />
          </div>
        )}

        <div className="glass-card" style={{ padding: 24, marginBottom: 40 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem" }}>All Participants</h2>
            <span className="badge badge-purple">{leaderboard.length} Players</span>
          </div>

          {leaderboard.map((entry, i) => (
            <div key={entry.id} className="animate-fade-in-up" style={{
              ...styles.row,
              ...(entry.id === user?.id ? styles.currentUser : {}),
              animationDelay: `${0.1 + i * 0.05}s`, opacity: 0
            }}>
              <span style={styles.rank}>{getRankIcon(entry.rank)}</span>
              <span style={styles.avatar}>{entry.avatar}</span>
              <span style={{ flex: 1, fontWeight: 500, fontSize: "0.9rem", display: "flex", alignItems: "center", gap: 8 }}>
                {entry.name}
                {entry.id === user?.id && <span style={styles.youBadge}>YOU</span>}
              </span>
              <span style={styles.stat}>📍 {entry.sectionsVisited}</span>
              <span style={styles.stat}>💬 {entry.questionsAsked}</span>
              <span style={styles.points}>{entry.points} <small style={{ color: "var(--text-muted)" }}>pts</small></span>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", padding: "20px 0 40px" }}>
          <h3 className="section-title" style={{ fontSize: "1.3rem" }}>How to Earn Points</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginTop: 24 }}>
            {[["✅","Check In","+50"],["📍","Visit Section","+20"],["💬","Ask AI","+10"]].map(([icon,label,pts]) => (
              <div key={label} className="glass-card" style={{ padding: 24, textAlign: "center" }}>
                <div style={{ fontSize: "1.8rem" }}>{icon}</div>
                <strong style={{ fontFamily: "var(--font-display)" }}>{label}</strong>
                <div style={{ color: "var(--accent-emerald)", fontWeight: 700, fontSize: "1.1rem" }}>{pts} pts</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PodiumCard({ entry, medal, height, isFirst }) {
  return (
    <div style={{ textAlign: "center", width: 200 }}>
      {isFirst && <div style={{ fontSize: "2rem", animation: "float 2s ease-in-out infinite" }}>👑</div>}
      <div style={{
        width: 64, height: 64, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "2rem", background: "var(--bg-glass)", border: isFirst ? "2px solid #f59e0b" : "2px solid var(--border-glass)",
        margin: "0 auto 12px", boxShadow: isFirst ? "0 0 30px rgba(245,158,11,0.3)" : "none"
      }}>{entry.avatar}</div>
      <div style={{ fontSize: "1.5rem" }}>{medal}</div>
      <h3 style={{ fontFamily: "var(--font-display)", fontSize: "0.95rem", margin: "8px 0 4px" }}>{entry.name}</h3>
      <p style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: "var(--accent-amber)" }}>{entry.points} pts</p>
      <div style={{
        height, borderRadius: "12px 12px 0 0", marginTop: 16,
        background: isFirst ? "linear-gradient(180deg,rgba(245,158,11,0.3),rgba(245,158,11,0.08))" : "linear-gradient(180deg,rgba(148,163,184,0.2),rgba(148,163,184,0.05))",
        border: `1px solid ${isFirst ? "rgba(245,158,11,0.2)" : "rgba(148,163,184,0.15)"}`, borderBottom: "none"
      }} />
    </div>
  );
}

const styles = {
  podium: { display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 16, marginBottom: 40, padding: "40px 0 0" },
  row: { display: "grid", gridTemplateColumns: "50px 40px 1.5fr 80px 80px 100px", alignItems: "center", padding: "14px 16px", borderRadius: 8, transition: "all 0.25s", gap: 8, marginBottom: 4 },
  currentUser: { background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 8 },
  rank: { fontSize: "1.1rem", fontFamily: "var(--font-display)", fontWeight: 700 },
  avatar: { fontSize: "1.3rem" },
  youBadge: { fontSize: "0.6rem", padding: "2px 8px", background: "var(--gradient-primary)", borderRadius: 999, color: "white", fontWeight: 700, letterSpacing: 1 },
  stat: { fontSize: "0.85rem", color: "var(--text-secondary)" },
  points: { fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: "var(--accent-amber)" },
};
