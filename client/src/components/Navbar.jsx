/**
 * =============================================
 *  INTERACT – Navbar Component
 *  Navigation with branding and user info
 * =============================================
 */

import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = user
    ? [
        { path: "/dashboard", label: "Dashboard", icon: "📊" },
        { path: "/chat", label: "AI Chat", icon: "🤖" },
        { path: "/navigate", label: "Navigate", icon: "🗺️" },
        { path: "/checkin", label: "Check-in", icon: "📱" },
        { path: "/leaderboard", label: "Leaderboard", icon: "🏆" },
        ...(user.role === "admin"
          ? [{ path: "/admin", label: "Admin", icon: "⚙️" }]
          : []),
      ]
    : [];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-inner container">
        {/* Logo / Brand */}
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">✦</span>
          <div className="brand-text">
            <span className="brand-name"><span className="brand-inter">Inter</span><span className="brand-act">act</span></span>
            <span className="brand-sub">smart event ai</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        {user && (
          <div className={`navbar-links ${mobileOpen ? "mobile-open" : ""}`}>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link ${isActive(link.path) ? "active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                <span className="nav-icon">{link.icon}</span>
                <span className="nav-label">{link.label}</span>
              </Link>
            ))}
          </div>
        )}

        {/* User Info + Actions */}
        <div className="navbar-actions">
          {user ? (
            <div className="user-info">
              <div className="user-points">
                <span className="points-icon">⚡</span>
                <span className="points-value">{user.points || 0}</span>
              </div>
              <div className="user-avatar-wrapper">
                <span className="user-avatar">{user.avatar}</span>
                <div className="user-dropdown">
                  <div className="dropdown-header">
                    <span className="dropdown-name">{user.name}</span>
                    <span className="dropdown-email">{user.email}</span>
                  </div>
                  <div className="dropdown-divider" />
                  <button onClick={logout} className="dropdown-item logout-btn">
                    🚪 Logout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Link to="/" className="btn btn-primary btn-sm">
              Get Started
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          {user && (
            <button
              className="mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <span className={`hamburger ${mobileOpen ? "open" : ""}`}>
                <span />
                <span />
                <span />
              </span>
            </button>
          )}
        </div>
      </div>

      <style>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(6, 6, 15, 0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }

        .navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 70px;
          gap: 24px;
        }

        /* Brand */
        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .brand-icon {
          font-size: 1.5rem;
          color: #8b5cf6;
          filter: drop-shadow(0 0 8px rgba(139, 92, 246, 0.5));
        }

        .brand-text {
          display: flex;
          flex-direction: column;
          line-height: 1;
        }

        .brand-name {
          font-size: 1.35rem;
          font-weight: 700;
          letter-spacing: -0.5px;
        }

        .brand-inter {
          font-family: var(--font-display);
          color: #ffffff;
        }

        .brand-act {
          font-family: var(--font-handwriting);
          font-size: 1.45rem;
          color: #8b5cf6;
        }

        .brand-sub {
          font-family: var(--font-handwriting);
          font-size: 0.85rem;
          color: var(--text-muted);
          letter-spacing: 1px;
          margin-top: 1px;
        }

        /* Nav Links */
        .navbar-links {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: var(--radius-md);
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-secondary);
          transition: all var(--transition-base);
          white-space: nowrap;
        }

        .nav-link:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.06);
        }

        .nav-link.active {
          color: var(--text-primary);
          background: rgba(139, 92, 246, 0.15);
        }

        .nav-link.active .nav-icon {
          transform: scale(1.1);
        }

        .nav-icon {
          font-size: 1rem;
          transition: transform var(--transition-base);
        }

        /* User Actions */
        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .user-points {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 6px 12px;
          background: rgba(245, 158, 11, 0.1);
          border: 1px solid rgba(245, 158, 11, 0.2);
          border-radius: var(--radius-full);
          font-weight: 600;
          font-size: 0.85rem;
          color: var(--accent-amber);
        }

        .points-icon {
          font-size: 0.9rem;
        }

        .user-avatar-wrapper {
          position: relative;
        }

        .user-avatar {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--bg-glass);
          border: 2px solid var(--border-glass);
          font-size: 1.2rem;
          cursor: pointer;
          transition: all var(--transition-base);
        }

        .user-avatar:hover {
          border-color: var(--accent-purple);
          box-shadow: 0 0 16px rgba(139, 92, 246, 0.3);
        }

        .user-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          width: 220px;
          background: rgba(12, 12, 29, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border-glass);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-elevated);
          opacity: 0;
          visibility: hidden;
          transform: translateY(-8px);
          transition: all var(--transition-base);
          overflow: hidden;
        }

        .user-avatar-wrapper:hover .user-dropdown {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .dropdown-header {
          padding: 14px 16px;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .dropdown-name {
          font-weight: 600;
          font-size: 0.9rem;
        }

        .dropdown-email {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .dropdown-divider {
          height: 1px;
          background: var(--border-glass);
        }

        .dropdown-item {
          display: block;
          width: 100%;
          padding: 10px 16px;
          text-align: left;
          font-size: 0.85rem;
          color: var(--text-secondary);
          background: none;
          transition: all var(--transition-fast);
        }

        .dropdown-item:hover {
          background: rgba(255, 255, 255, 0.06);
          color: var(--text-primary);
        }

        .logout-btn:hover {
          color: var(--accent-rose);
        }

        /* Mobile Toggle */
        .mobile-toggle {
          display: none;
          background: none;
          padding: 8px;
        }

        .hamburger {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .hamburger span {
          display: block;
          width: 22px;
          height: 2px;
          background: var(--text-primary);
          border-radius: 2px;
          transition: all var(--transition-base);
        }

        .hamburger.open span:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }
        .hamburger.open span:nth-child(2) {
          opacity: 0;
        }
        .hamburger.open span:nth-child(3) {
          transform: rotate(-45deg) translate(5px, -5px);
        }

        /* Mobile Responsive */
        @media (max-width: 900px) {
          .mobile-toggle {
            display: block;
          }

          .navbar-links {
            position: fixed;
            top: 70px;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(6, 6, 15, 0.97);
            backdrop-filter: blur(20px);
            flex-direction: column;
            padding: 24px;
            gap: 8px;
            transform: translateX(100%);
            transition: transform var(--transition-slow);
          }

          .navbar-links.mobile-open {
            transform: translateX(0);
          }

          .nav-link {
            width: 100%;
            padding: 14px 18px;
            font-size: 1rem;
            border-radius: var(--radius-md);
          }

          .user-points {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
}
