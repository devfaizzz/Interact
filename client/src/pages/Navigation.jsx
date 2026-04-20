/**
 * =============================================
 *  INTERACT – Navigation Page
 *  Interactive venue map with pathfinding
 * =============================================
 */

import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Toast";

export default function Navigation() {
  const { user, refreshUser } = useAuth();
  const toast = useToast();
  const [sections, setSections] = useState([]);
  const [fromSection, setFromSection] = useState("entrance");
  const [toSection, setToSection] = useState("");
  const [directions, setDirections] = useState(null);
  const [activePath, setActivePath] = useState([]);
  const [hoveredSection, setHoveredSection] = useState(null);

  useEffect(() => {
    fetch("/api/navigation/map")
      .then((r) => r.json())
      .then((data) => setSections(data.sections || []))
      .catch(() => {});
  }, []);

  const getDirections = async () => {
    if (!fromSection || !toSection) {
      toast("Please select both start and destination", "error");
      return;
    }

    try {
      const res = await fetch("/api/navigation/directions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ from: fromSection, to: toSection, userId: user.id }),
      });
      const data = await res.json();
      setDirections(data);
      setActivePath(data.path || []);
      if (data.steps && data.steps.length > 0) {
        toast(`Route found! ${data.estimatedTime} 🚶`, "success");
        refreshUser();
      }
    } catch (err) {
      toast("Failed to get directions", "error");
    }
  };

  const handleVisit = async (sectionId) => {
    try {
      const res = await fetch("/api/navigation/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id, sectionId }),
      });
      const data = await res.json();
      toast(data.message, data.pointsEarned > 0 ? "success" : "info");
      refreshUser();
    } catch (err) {
      toast("Failed to record visit", "error");
    }
  };

  // SVG connections between sections
  const connections = [
    ["entrance", "registration"],
    ["registration", "food-court"],
    ["registration", "networking"],
    ["food-court", "main-stage"],
    ["main-stage", "hall-a"],
    ["main-stage", "hall-b"],
    ["main-stage", "networking"],
    ["hall-b", "workshop"],
    ["workshop", "exit"],
    ["networking", "hall-a"],
  ];

  const getSectionPos = (id) => sections.find((s) => s.id === id);

  return (
    <div className="nav-page">
      <div className="container page-wrapper">
        <div className="page-header animate-fade-in-up">
          <h1>🗺️ Venue Navigation</h1>
          <p>Explore the venue and find your way around TechVerse 2026</p>
        </div>

        <div className="nav-layout">
          {/* Map Section */}
          <div className="map-container glass-card animate-fade-in-up delay-1">
            <svg viewBox="0 0 750 520" className="venue-map">
              {/* Grid dots background */}
              <defs>
                <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <circle cx="15" cy="15" r="1" fill="rgba(255,255,255,0.05)" />
                </pattern>
              </defs>
              <rect width="750" height="520" fill="url(#grid)" />

              {/* Draw connections */}
              {connections.map(([fromId, toId], i) => {
                const from = getSectionPos(fromId);
                const to = getSectionPos(toId);
                if (!from || !to) return null;

                const isActive =
                  activePath.includes(fromId) && activePath.includes(toId) &&
                  Math.abs(activePath.indexOf(fromId) - activePath.indexOf(toId)) === 1;

                return (
                  <line
                    key={i}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={isActive ? "#8b5cf6" : "rgba(255,255,255,0.08)"}
                    strokeWidth={isActive ? 3 : 1.5}
                    strokeDasharray={isActive ? "" : "6 4"}
                    className={isActive ? "path-active" : ""}
                  />
                );
              })}

              {/* Draw active path arrows */}
              {activePath.map((id, i) => {
                if (i === activePath.length - 1) return null;
                const from = getSectionPos(id);
                const to = getSectionPos(activePath[i + 1]);
                if (!from || !to) return null;
                const midX = (from.x + to.x) / 2;
                const midY = (from.y + to.y) / 2;
                return (
                  <circle
                    key={`arrow-${i}`}
                    cx={midX}
                    cy={midY}
                    r={4}
                    fill="#8b5cf6"
                    className="path-dot"
                    style={{ animationDelay: `${i * 0.2}s` }}
                  />
                );
              })}

              {/* Draw sections */}
              {sections.map((section) => {
                const isInPath = activePath.includes(section.id);
                const isHovered = hoveredSection === section.id;
                const isVisited = user?.visitedSections?.includes(section.id);

                return (
                  <g
                    key={section.id}
                    className={`map-section ${isInPath ? "in-path" : ""} ${isHovered ? "hovered" : ""}`}
                    onMouseEnter={() => setHoveredSection(section.id)}
                    onMouseLeave={() => setHoveredSection(null)}
                    onClick={() => handleVisit(section.id)}
                    style={{ cursor: "pointer" }}
                  >
                    {/* Glow effect */}
                    {isInPath && (
                      <circle
                        cx={section.x}
                        cy={section.y}
                        r={32}
                        fill={`${section.color}20`}
                        className="section-glow"
                      />
                    )}

                    {/* Section circle */}
                    <circle
                      cx={section.x}
                      cy={section.y}
                      r={24}
                      fill={isInPath ? `${section.color}30` : "rgba(255,255,255,0.06)"}
                      stroke={isInPath ? section.color : "rgba(255,255,255,0.12)"}
                      strokeWidth={isInPath ? 2.5 : 1.5}
                    />

                    {/* Visited indicator */}
                    {isVisited && (
                      <circle
                        cx={section.x + 18}
                        cy={section.y - 18}
                        r={6}
                        fill="#10b981"
                        stroke="#06060f"
                        strokeWidth={2}
                      />
                    )}

                    {/* Icon */}
                    <text
                      x={section.x}
                      y={section.y + 5}
                      textAnchor="middle"
                      fontSize="16"
                      className="section-icon"
                    >
                      {section.icon}
                    </text>

                    {/* Label */}
                    <text
                      x={section.x}
                      y={section.y + 44}
                      textAnchor="middle"
                      fill={isInPath ? section.color : "rgba(255,255,255,0.6)"}
                      fontSize="11"
                      fontWeight={isInPath ? "600" : "400"}
                      fontFamily="Inter, sans-serif"
                    >
                      {section.name}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Map Legend */}
            <div className="map-legend">
              <span className="legend-item">
                <span className="legend-dot" style={{ background: "#10b981" }} /> Visited
              </span>
              <span className="legend-item">
                <span className="legend-dot" style={{ background: "#8b5cf6" }} /> Active Route
              </span>
              <span className="legend-item">
                <span className="legend-dot" style={{ background: "rgba(255,255,255,0.3)" }} /> Unvisited
              </span>
            </div>
          </div>

          {/* Controls Panel */}
          <div className="nav-panel">
            {/* Direction Finder */}
            <div className="glass-card nav-controls animate-fade-in-up delay-2">
              <h3>📍 Find Directions</h3>
              <div className="direction-form">
                <label>
                  <span>From:</span>
                  <select
                    className="input-field"
                    value={fromSection}
                    onChange={(e) => setFromSection(e.target.value)}
                  >
                    <option value="">Select start</option>
                    {sections.map((s) => (
                      <option key={s.id} value={s.id}>{s.icon} {s.name}</option>
                    ))}
                  </select>
                </label>
                <label>
                  <span>To:</span>
                  <select
                    className="input-field"
                    value={toSection}
                    onChange={(e) => setToSection(e.target.value)}
                  >
                    <option value="">Select destination</option>
                    {sections.map((s) => (
                      <option key={s.id} value={s.id}>{s.icon} {s.name}</option>
                    ))}
                  </select>
                </label>
                <button className="btn btn-primary" onClick={getDirections} style={{ width: "100%" }}>
                  Get Directions →
                </button>
              </div>
            </div>

            {/* Directions Result */}
            {directions && (
              <div className="glass-card nav-result animate-fade-in-up">
                <h3>🚶 Route</h3>
                <p className="route-time">{directions.estimatedTime}</p>
                <div className="route-steps">
                  {directions.steps?.map((step, i) => (
                    <div key={i} className="route-step">
                      <div className="step-connector">
                        <span className="step-dot" />
                        {i < directions.steps.length - 1 && <span className="step-line" />}
                      </div>
                      <div className="step-info">
                        <span className="step-icon">{step.fromIcon}</span>
                        <span>{step.from}</span>
                        <span className="step-arrow">→</span>
                        <span className="step-icon">{step.toIcon}</span>
                        <span>{step.to}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Visited Sections */}
            <div className="glass-card nav-visited animate-fade-in-up delay-3">
              <h3>✅ Visited ({user?.visitedSections?.length || 0}/{sections.length})</h3>
              <div className="visited-grid">
                {sections.map((s) => {
                  const visited = user?.visitedSections?.includes(s.id);
                  return (
                    <div
                      key={s.id}
                      className={`visited-item ${visited ? "is-visited" : ""}`}
                      onClick={() => handleVisit(s.id)}
                    >
                      <span>{s.icon}</span>
                      <span className="visited-name">{s.name}</span>
                      {visited && <span className="visited-check">✓</span>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .nav-layout {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 24px;
        }

        /* Map */
        .map-container {
          padding: 24px;
          overflow: hidden;
        }

        .venue-map {
          width: 100%;
          height: auto;
          border-radius: var(--radius-md);
        }

        .map-section {
          transition: all 0.3s ease;
        }

        .section-icon {
          pointer-events: none;
        }

        .section-glow {
          animation: pulse-glow 2s ease infinite;
        }

        .path-active {
          filter: drop-shadow(0 0 6px rgba(139, 92, 246, 0.5));
        }

        .path-dot {
          animation: pulse-glow 1.5s ease infinite;
        }

        .map-legend {
          display: flex;
          gap: 20px;
          justify-content: center;
          margin-top: 16px;
          padding-top: 12px;
          border-top: 1px solid var(--border-glass);
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .legend-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        /* Controls */
        .nav-panel {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .nav-controls,
        .nav-result,
        .nav-visited {
          padding: 24px;
        }

        .nav-controls h3,
        .nav-result h3,
        .nav-visited h3 {
          font-family: var(--font-display);
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 16px;
        }

        .direction-form {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .direction-form label {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .direction-form label span {
          font-size: 0.8rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .direction-form select {
          cursor: pointer;
        }

        /* Route Result */
        .route-time {
          font-family: var(--font-display);
          font-size: 0.9rem;
          color: var(--accent-cyan);
          font-weight: 600;
          margin-bottom: 16px;
        }

        .route-steps {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .route-step {
          display: flex;
          gap: 12px;
          align-items: flex-start;
        }

        .step-connector {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding-top: 4px;
        }

        .step-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--accent-purple);
          flex-shrink: 0;
        }

        .step-line {
          width: 2px;
          height: 30px;
          background: rgba(139, 92, 246, 0.3);
        }

        .step-info {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          padding: 6px 0;
          flex-wrap: wrap;
        }

        .step-arrow {
          color: var(--text-muted);
        }

        .step-icon {
          font-size: 1rem;
        }

        /* Visited */
        .visited-grid {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .visited-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          cursor: pointer;
          transition: all var(--transition-base);
          border: 1px solid transparent;
        }

        .visited-item:hover {
          background: rgba(255, 255, 255, 0.06);
        }

        .visited-item.is-visited {
          background: rgba(16, 185, 129, 0.08);
          border-color: rgba(16, 185, 129, 0.15);
        }

        .visited-name {
          flex: 1;
        }

        .visited-check {
          color: var(--accent-emerald);
          font-weight: 700;
        }

        @media (max-width: 900px) {
          .nav-layout {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
