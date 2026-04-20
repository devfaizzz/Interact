/**
 * =============================================
 *  INTERACT – Check-in Page
 *  QR code generation & simulated scanning
 * =============================================
 */

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Toast";

export default function CheckIn() {
  const { user, refreshUser } = useAuth();
  const toast = useToast();
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [scanCode, setScanCode] = useState("");

  const handleCheckIn = async () => {
    setScanning(true);
    setScanResult(null);

    // Simulate scanning delay
    await new Promise((r) => setTimeout(r, 1500));

    try {
      const res = await fetch("/api/checkin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user.id }),
      });
      const data = await res.json();
      setScanResult(data);

      if (data.pointsEarned > 0) {
        toast(`${data.message} +${data.pointsEarned} points!`, "success");
      } else {
        toast(data.message, "info");
      }
      refreshUser();
    } catch (err) {
      toast("Check-in failed. Please try again.", "error");
    } finally {
      setScanning(false);
    }
  };

  const handleScanQR = async () => {
    if (!scanCode.trim()) {
      toast("Please enter a QR code", "error");
      return;
    }

    setScanning(true);
    await new Promise((r) => setTimeout(r, 1000));

    try {
      const res = await fetch("/api/checkin/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ qrCode: scanCode.trim() }),
      });
      const data = await res.json();
      setScanResult(data);
      toast(data.message, "success");
      refreshUser();
    } catch (err) {
      toast("Invalid QR code", "error");
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className="checkin-page">
      <div className="container page-wrapper">
        <div className="page-header animate-fade-in-up">
          <h1>📱 QR Check-in</h1>
          <p>Generate your event QR code and check in at the venue</p>
        </div>

        <div className="checkin-layout">
          {/* QR Code Display */}
          <div className="glass-card qr-section animate-fade-in-up delay-1">
            <h2>Your Event QR Code</h2>
            <p className="qr-subtitle">Show this at the entrance for quick check-in</p>

            <div className="qr-container">
              <div className="qr-wrapper">
                <QRCodeSVG
                  value={user?.qrCode || "INTERACT-DEMO"}
                  size={200}
                  bgColor="transparent"
                  fgColor="#f0f0f8"
                  level="H"
                  includeMargin={false}
                />
              </div>
              <div className="qr-code-text">{user?.qrCode}</div>
            </div>

            <div className="qr-info">
              <div className="qr-info-row">
                <span>👤 Attendee</span>
                <strong>{user?.name}</strong>
              </div>
              <div className="qr-info-row">
                <span>📧 Email</span>
                <strong>{user?.email}</strong>
              </div>
              <div className="qr-info-row">
                <span>🎫 Status</span>
                <strong>
                  {user?.checkedIn ? (
                    <span style={{ color: "var(--accent-emerald)" }}>✅ Checked In</span>
                  ) : (
                    <span style={{ color: "var(--accent-amber)" }}>⏳ Pending</span>
                  )}
                </strong>
              </div>
              {user?.checkinTime && (
                <div className="qr-info-row">
                  <span>🕐 Time</span>
                  <strong>{new Date(user.checkinTime).toLocaleString()}</strong>
                </div>
              )}
            </div>
          </div>

          {/* Check-in Actions */}
          <div className="checkin-actions">
            {/* Quick Check-in */}
            <div className="glass-card action-card animate-fade-in-up delay-2">
              <div className="action-icon">✅</div>
              <h3>Quick Check-in</h3>
              <p>Tap the button below to simulate checking in at the event entrance.</p>

              {scanResult && (
                <div className={`scan-result ${scanResult.pointsEarned > 0 ? "success" : "info"}`}>
                  <span>{scanResult.message}</span>
                  {scanResult.pointsEarned > 0 && (
                    <span className="result-points">+{scanResult.pointsEarned} pts</span>
                  )}
                </div>
              )}

              <button
                className={`btn ${user?.checkedIn ? "btn-secondary" : "btn-primary"} btn-lg`}
                onClick={handleCheckIn}
                disabled={scanning}
                style={{ width: "100%" }}
              >
                {scanning ? (
                  <span className="scan-animation">
                    <span className="scan-bar" />
                    Scanning...
                  </span>
                ) : user?.checkedIn ? (
                  "Already Checked In ✓"
                ) : (
                  "📱 Check In Now"
                )}
              </button>
            </div>

            {/* Manual QR Scan */}
            <div className="glass-card action-card animate-fade-in-up delay-3">
              <div className="action-icon">🔍</div>
              <h3>Scan QR Code</h3>
              <p>Enter a QR code manually to simulate scanning another attendee's badge.</p>
              <div className="scan-form">
                <input
                  type="text"
                  className="input-field"
                  placeholder="Enter QR code (e.g., INTERACT-U2-MEERA)"
                  value={scanCode}
                  onChange={(e) => setScanCode(e.target.value)}
                />
                <button
                  className="btn btn-accent"
                  onClick={handleScanQR}
                  disabled={scanning}
                  style={{ width: "100%" }}
                >
                  🔍 Scan Code
                </button>
              </div>
            </div>

            {/* Points Info */}
            <div className="glass-card action-card animate-fade-in-up delay-4">
              <div className="action-icon">⚡</div>
              <h3>Check-in Rewards</h3>
              <div className="rewards-list">
                <div className="reward-item">
                  <span>First check-in</span>
                  <span className="reward-pts">+50 pts</span>
                </div>
                <div className="reward-item">
                  <span>Already checked in</span>
                  <span className="reward-pts dim">+0 pts</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .checkin-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 32px;
          align-items: start;
        }

        /* QR Section */
        .qr-section {
          padding: 40px;
          text-align: center;
        }

        .qr-section h2 {
          font-family: var(--font-display);
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 6px;
        }

        .qr-subtitle {
          color: var(--text-muted);
          font-size: 0.85rem;
          margin-bottom: 32px;
        }

        .qr-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          margin-bottom: 32px;
        }

        .qr-wrapper {
          padding: 24px;
          background: rgba(139, 92, 246, 0.08);
          border: 2px solid rgba(139, 92, 246, 0.2);
          border-radius: var(--radius-xl);
          position: relative;
          animation: pulse-glow 3s ease infinite;
        }

        .qr-code-text {
          font-family: var(--font-display);
          font-size: 0.85rem;
          color: var(--text-secondary);
          letter-spacing: 2px;
          font-weight: 600;
        }

        .qr-info {
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .qr-info-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 14px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
        }

        .qr-info-row span:first-child {
          color: var(--text-muted);
        }

        /* Action Cards */
        .checkin-actions {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .action-card {
          padding: 28px;
        }

        .action-icon {
          font-size: 2rem;
          margin-bottom: 12px;
        }

        .action-card h3 {
          font-family: var(--font-display);
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 8px;
        }

        .action-card p {
          color: var(--text-secondary);
          font-size: 0.85rem;
          margin-bottom: 20px;
          line-height: 1.5;
        }

        .scan-form {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .scan-result {
          padding: 14px;
          border-radius: var(--radius-md);
          margin-bottom: 16px;
          font-size: 0.85rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .scan-result.success {
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.2);
        }

        .scan-result.info {
          background: rgba(6, 182, 212, 0.1);
          border: 1px solid rgba(6, 182, 212, 0.2);
        }

        .result-points {
          font-family: var(--font-display);
          font-weight: 700;
          color: var(--accent-emerald);
        }

        .scan-animation {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .scan-bar {
          width: 20px;
          height: 2px;
          background: white;
          animation: shimmer 0.8s ease infinite;
        }

        /* Rewards */
        .rewards-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .reward-item {
          display: flex;
          justify-content: space-between;
          padding: 10px 12px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
        }

        .reward-pts {
          font-family: var(--font-display);
          font-weight: 600;
          color: var(--accent-emerald);
        }

        .reward-pts.dim {
          color: var(--text-muted);
        }

        @media (max-width: 768px) {
          .checkin-layout {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
