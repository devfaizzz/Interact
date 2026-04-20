/**
 * =============================================
 *  INTERACT – Admin Dashboard
 *  Engagement stats, user management
 * =============================================
 */

import { useState, useEffect } from "react";

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/admin/stats").then((r) => r.json()),
      fetch("/api/admin/users").then((r) => r.json()),
    ]).then(([statsData, usersData]) => {
      setStats(statsData.stats);
      setUsers(usersData.attendees || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-container"><div className="spinner" /></div>;

  const tabs = [
    { id: "overview", label: "📊 Overview" },
    { id: "users", label: "👥 Users" },
    { id: "activity", label: "📈 Activity" },
  ];

  return (
    <div className="admin-page">
      <div className="container page-wrapper">
        <div className="page-header animate-fade-in-up">
          <h1>⚙️ Admin Dashboard</h1>
          <p>Monitor engagement, attendance, and user activity</p>
        </div>

        {/* Tabs */}
        <div style={s.tabs} className="animate-fade-in-up delay-1">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              style={{ ...s.tab, ...(activeTab === t.id ? s.tabActive : {}) }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && stats && (
          <div>
            <div style={s.statGrid} className="animate-fade-in-up delay-2">
              {[
                { icon: "👥", value: stats.totalUsers, label: "Total Attendees", color: "#8b5cf6" },
                { icon: "✅", value: stats.checkedInUsers, label: "Checked In", color: "#10b981" },
                { icon: "📊", value: `${stats.checkinRate}%`, label: "Check-in Rate", color: "#06b6d4" },
                { icon: "⚡", value: stats.totalPoints, label: "Total Points", color: "#f59e0b" },
                { icon: "💬", value: stats.totalQuestions, label: "AI Questions", color: "#f43f5e" },
                { icon: "📍", value: stats.totalSectionVisits, label: "Section Visits", color: "#6366f1" },
                { icon: "📈", value: stats.averagePoints, label: "Avg Points/User", color: "#14b8a6" },
                { icon: "🗺️", value: stats.averageSectionsPerUser, label: "Avg Sections/User", color: "#ec4899" },
              ].map((card, i) => (
                <div key={i} className="stat-card" style={{ animationDelay: `${0.1 * i}s` }}>
                  <div className="stat-icon">{card.icon}</div>
                  <div className="stat-value">{card.value}</div>
                  <div className="stat-label">{card.label}</div>
                </div>
              ))}
            </div>

            {/* Charts (simulated with bars) */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 32 }}>
              <div className="glass-card" style={{ padding: 24 }}>
                <h3 style={s.cardTitle}>📊 Engagement Distribution</h3>
                {[
                  { label: "Check-ins", value: stats.checkedInUsers, max: stats.totalUsers, color: "#10b981" },
                  { label: "AI Queries", value: stats.totalQuestions, max: 50, color: "#8b5cf6" },
                  { label: "Visits", value: stats.totalSectionVisits, max: 50, color: "#06b6d4" },
                ].map((bar) => (
                  <div key={bar.label} style={{ marginBottom: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: "0.85rem" }}>
                      <span style={{ color: "var(--text-secondary)" }}>{bar.label}</span>
                      <span style={{ fontWeight: 600 }}>{bar.value}</span>
                    </div>
                    <div style={{ height: 8, background: "rgba(255,255,255,0.06)", borderRadius: 4, overflow: "hidden" }}>
                      <div style={{
                        height: "100%", width: `${Math.min((bar.value / bar.max) * 100, 100)}%`,
                        background: bar.color, borderRadius: 4, transition: "width 1s ease"
                      }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="glass-card" style={{ padding: 24 }}>
                <h3 style={s.cardTitle}>🏆 Top Performers</h3>
                {users.sort((a, b) => b.points - a.points).slice(0, 5).map((u, i) => (
                  <div key={u.id} style={s.topUser}>
                    <span style={{ fontSize: "1.2rem" }}>{u.avatar}</span>
                    <span style={{ flex: 1, fontSize: "0.85rem", fontWeight: 500 }}>{u.name}</span>
                    <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--accent-amber)" }}>
                      {u.points} pts
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <div className="glass-card animate-fade-in-up" style={{ padding: 24 }}>
            <h3 style={{ ...s.cardTitle, marginBottom: 20 }}>👥 All Attendees</h3>
            <div style={{ overflowX: "auto" }}>
              <table style={s.table}>
                <thead>
                  <tr>
                    {["", "Name", "Email", "Status", "Points", "Sections", "Questions"].map((h) => (
                      <th key={h} style={s.th}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} style={s.tr}>
                      <td style={s.td}><span style={{ fontSize: "1.3rem" }}>{u.avatar}</span></td>
                      <td style={{ ...s.td, fontWeight: 600 }}>{u.name}</td>
                      <td style={{ ...s.td, color: "var(--text-muted)", fontSize: "0.8rem" }}>{u.email}</td>
                      <td style={s.td}>
                        <span className={`badge ${u.checkedIn ? "badge-emerald" : "badge-amber"}`}>
                          {u.checkedIn ? "Checked In" : "Pending"}
                        </span>
                      </td>
                      <td style={{ ...s.td, fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--accent-amber)" }}>
                        {u.points}
                      </td>
                      <td style={s.td}>{u.visitedSections.length}</td>
                      <td style={s.td}>{u.questionsAsked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Activity Tab */}
        {activeTab === "activity" && stats && (
          <div className="glass-card animate-fade-in-up" style={{ padding: 24 }}>
            <h3 style={{ ...s.cardTitle, marginBottom: 20 }}>📈 Recent Activity</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {stats.engagementLogs.reverse().map((log, i) => {
                const u = users.find((u) => u.id === log.userId);
                const actionIcons = { checkin: "✅", visit: "📍", question: "💬" };
                const actionLabels = {
                  checkin: "checked in",
                  visit: `visited ${log.section || "a section"}`,
                  question: "asked AI a question",
                };
                return (
                  <div key={i} style={s.activityItem}>
                    <span style={{ fontSize: "1.1rem" }}>{actionIcons[log.action] || "📌"}</span>
                    <span style={{ flex: 1, fontSize: "0.85rem" }}>
                      <strong>{u?.name || log.userId}</strong> {actionLabels[log.action] || log.action}
                    </span>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                      +{log.points} pts
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const s = {
  tabs: { display: "flex", gap: 4, background: "rgba(255,255,255,0.04)", padding: 4, borderRadius: 12, marginBottom: 32 },
  tab: { flex: 1, padding: "12px 16px", background: "none", border: "none", color: "var(--text-muted)", fontWeight: 600, fontSize: "0.9rem", borderRadius: 8, cursor: "pointer", transition: "all 0.25s", fontFamily: "inherit" },
  tabActive: { background: "var(--gradient-primary)", color: "white" },
  statGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 },
  cardTitle: { fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 600, marginBottom: 16 },
  topUser: { display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "rgba(255,255,255,0.03)", borderRadius: 8, marginBottom: 8 },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { textAlign: "left", padding: "10px 14px", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5, borderBottom: "1px solid rgba(255,255,255,0.06)" },
  td: { padding: "12px 14px", fontSize: "0.85rem", borderBottom: "1px solid rgba(255,255,255,0.04)" },
  tr: { transition: "background 0.2s" },
  activityItem: { display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: "rgba(255,255,255,0.03)", borderRadius: 8 },
};
