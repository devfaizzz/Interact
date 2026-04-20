/**
 * =============================================
 *  INTERACT – Dashboard Page
 *  User dashboard with stats, schedule, actions
 * =============================================
 */

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, refreshUser } = useAuth();
  const [schedule, setSchedule] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    refreshUser();
    fetch("/api/event")
      .then((r) => r.json())
      .then((data) => setSchedule(data.schedule || []))
      .catch(() => {});
    fetch("/api/leaderboard?limit=5")
      .then((r) => r.json())
      .then((data) => setLeaderboard(data.leaderboard || []))
      .catch(() => {});
  }, []);

  if (!user) return null;

  const currentRank = leaderboard.findIndex((l) => l.id === user.id) + 1;

  return (
    <div className="dashboard-page">
      <div className="container page-wrapper">
        {/* Welcome Header */}
        <div className="dash-header animate-fade-in-up">
          <div className="dash-welcome">
            <span className="dash-avatar">{user.avatar}</span>
            <div>
              <h1 className="dash-greeting">
                Welcome, <span className="highlight">{user.name.split(" ")[0]}</span>! 👋
              </h1>
              <p className="dash-sub">TechVerse 2026 • Grand Convention Center, Mumbai</p>
            </div>
          </div>
          <div className="dash-quick-actions">
            <Link to="/chat" className="btn btn-primary btn-sm">🤖 Ask AI</Link>
            <Link to="/navigate" className="btn btn-secondary btn-sm">🗺️ Navigate</Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="dash-stats animate-fade-in-up delay-1">
          <div className="stat-card">
            <div className="stat-icon">⚡</div>
            <div className="stat-value">{user.points}</div>
            <div className="stat-label">Total Points</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📍</div>
            <div className="stat-value">{user.visitedSections?.length || 0}</div>
            <div className="stat-label">Sections Visited</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">💬</div>
            <div className="stat-value">{user.questionsAsked || 0}</div>
            <div className="stat-label">Questions Asked</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🏆</div>
            <div className="stat-value">#{currentRank || "—"}</div>
            <div className="stat-label">Leaderboard Rank</div>
          </div>
        </div>

        <div className="dash-grid">
          {/* Schedule */}
          <div className="dash-section glass-card animate-fade-in-up delay-2">
            <div className="dash-section-header">
              <h2>📅 Today's Schedule</h2>
              <span className="badge badge-purple">Day 1</span>
            </div>
            <div className="schedule-list">
              {schedule
                .filter((s) => s.day === 1)
                .slice(0, 5)
                .map((session) => (
                  <div key={session.id} className="schedule-item">
                    <div className="schedule-time">{session.time}</div>
                    <div className="schedule-info">
                      <div className="schedule-title">{session.title}</div>
                      <div className="schedule-meta">
                        📍 {session.location}
                        {session.speaker && ` • 🎤 ${session.speaker}`}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="dash-right">
            {/* Check-in Status */}
            <div className="dash-section glass-card animate-fade-in-up delay-3">
              <div className="dash-section-header">
                <h2>📱 Check-in Status</h2>
              </div>
              <div className="checkin-status">
                {user.checkedIn ? (
                  <div className="checkin-done">
                    <span className="checkin-check">✅</span>
                    <div>
                      <strong>Checked In</strong>
                      <p>{new Date(user.checkinTime).toLocaleString()}</p>
                    </div>
                  </div>
                ) : (
                  <div className="checkin-pending">
                    <p>You haven't checked in yet!</p>
                    <Link to="/checkin" className="btn btn-accent btn-sm">
                      Check In Now →
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Mini Leaderboard */}
            <div className="dash-section glass-card animate-fade-in-up delay-4">
              <div className="dash-section-header">
                <h2>🏆 Top Participants</h2>
                <Link to="/leaderboard" className="view-all">View All →</Link>
              </div>
              <div className="mini-leaderboard">
                {leaderboard.slice(0, 3).map((entry) => (
                  <div
                    key={entry.id}
                    className={`lb-entry ${entry.id === user.id ? "current-user" : ""}`}
                  >
                    <span className="lb-rank">
                      {entry.rank === 1 ? "🥇" : entry.rank === 2 ? "🥈" : "🥉"}
                    </span>
                    <span className="lb-avatar">{entry.avatar}</span>
                    <span className="lb-name">{entry.name}</span>
                    <span className="lb-points">{entry.points} pts</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="dash-section glass-card animate-fade-in-up delay-5">
              <div className="dash-section-header">
                <h2>⚡ Earn More Points</h2>
              </div>
              <div className="earn-tips">
                <div className="earn-tip">
                  <span>📍 Visit new sections</span>
                  <span className="earn-pts">+20 pts</span>
                </div>
                <div className="earn-tip">
                  <span>💬 Ask the AI assistant</span>
                  <span className="earn-pts">+10 pts</span>
                </div>
                <div className="earn-tip">
                  <span>✅ Check in at the event</span>
                  <span className="earn-pts">+50 pts</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .dash-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 32px;
          flex-wrap: wrap;
          gap: 16px;
        }

        .dash-welcome {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .dash-avatar {
          font-size: 2.5rem;
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-glass);
          border: 2px solid var(--border-glass);
          border-radius: 50%;
        }

        .dash-greeting {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 700;
        }

        .dash-greeting .highlight {
          color: #8b5cf6;
        }

        .dash-sub {
          color: var(--text-secondary);
          font-size: 0.9rem;
          margin-top: 4px;
        }

        .dash-quick-actions {
          display: flex;
          gap: 10px;
        }

        /* Stats */
        .dash-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 32px;
        }

        /* Grid Layout */
        .dash-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 24px;
        }

        .dash-right {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .dash-section {
          padding: 24px;
        }

        .dash-section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .dash-section-header h2 {
          font-family: var(--font-display);
          font-size: 1.05rem;
          font-weight: 600;
        }

        .view-all {
          font-size: 0.8rem;
          color: var(--accent-purple);
          font-weight: 500;
          transition: color var(--transition-fast);
        }

        .view-all:hover {
          color: var(--accent-cyan);
        }

        /* Schedule */
        .schedule-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .schedule-item {
          display: flex;
          gap: 16px;
          padding: 14px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: var(--radius-md);
          border: 1px solid transparent;
          transition: all var(--transition-base);
        }

        .schedule-item:hover {
          background: rgba(255, 255, 255, 0.06);
          border-color: var(--border-glass);
        }

        .schedule-time {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 0.85rem;
          color: var(--accent-cyan);
          white-space: nowrap;
          min-width: 80px;
        }

        .schedule-title {
          font-weight: 600;
          font-size: 0.9rem;
          margin-bottom: 4px;
        }

        .schedule-meta {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        /* Check-in */
        .checkin-done {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.2);
          border-radius: var(--radius-md);
        }

        .checkin-check {
          font-size: 1.5rem;
        }

        .checkin-done strong {
          color: var(--accent-emerald);
        }

        .checkin-done p {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .checkin-pending {
          text-align: center;
          padding: 16px;
        }

        .checkin-pending p {
          color: var(--text-secondary);
          margin-bottom: 12px;
        }

        /* Mini Leaderboard */
        .mini-leaderboard {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .lb-entry {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: var(--radius-sm);
          transition: all var(--transition-base);
        }

        .lb-entry:hover {
          background: rgba(255, 255, 255, 0.06);
        }

        .lb-entry.current-user {
          background: rgba(139, 92, 246, 0.1);
          border: 1px solid rgba(139, 92, 246, 0.2);
        }

        .lb-rank {
          font-size: 1.1rem;
        }

        .lb-avatar {
          font-size: 1.1rem;
        }

        .lb-name {
          flex: 1;
          font-size: 0.85rem;
          font-weight: 500;
        }

        .lb-points {
          font-family: var(--font-display);
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--accent-amber);
        }

        /* Earn Tips */
        .earn-tips {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .earn-tip {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 12px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
        }

        .earn-pts {
          font-family: var(--font-display);
          font-weight: 600;
          color: var(--accent-emerald);
          font-size: 0.8rem;
        }

        @media (max-width: 900px) {
          .dash-stats {
            grid-template-columns: repeat(2, 1fr);
          }
          .dash-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .dash-stats {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
