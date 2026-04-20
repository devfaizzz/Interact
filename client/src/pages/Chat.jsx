/**
 * =============================================
 *  INTERACT – AI Chat Page
 *  Chat interface with Gemini AI assistant
 * =============================================
 */

import { useState, useRef, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Toast";

export default function Chat() {
  const { user, refreshUser } = useAuth();
  const toast = useToast();
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: `👋 Hey ${user?.name?.split(" ")[0] || "there"}! I'm **Interact AI**, your smart event assistant for TechVerse 2026.\n\nI can help you with:\n• 📍 Finding locations\n• 📅 Event schedule\n• 🎙️ Speaker info\n• 🗺️ Navigation\n• 🍔 Amenities\n\nWhat would you like to know?`,
      time: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Quick suggestion chips
  const suggestions = [
    "Where is Hall A?",
    "What's the schedule?",
    "Next session?",
    "Who are the speakers?",
    "Where's the food court?",
    "How do I earn points?",
  ];

  const handleSend = async (text = input) => {
    if (!text.trim()) return;

    const userMessage = { role: "user", text: text.trim(), time: new Date() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text.trim(), userId: user.id }),
      });
      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { role: "ai", text: data.reply, time: new Date(), source: data.source || "unknown" },
      ]);

      if (data.pointsEarned) {
        toast(`+${data.pointsEarned} points for asking! ⚡`, "success");
        refreshUser();
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "Oops! Something went wrong. Please try again. 😅", time: new Date(), source: "error" },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Voice input simulation
  const toggleVoice = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      toast("Voice input not supported in this browser", "error");
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      // Auto-send after voice input
      setTimeout(() => handleSend(transcript), 300);
    };
    recognition.onerror = () => {
      setIsListening(false);
      toast("Couldn't hear you. Try again?", "error");
    };

    recognition.start();
  };

  // Render markdown-like text
  const renderText = (text) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br />")
      .replace(/• /g, "• ");
  };

  return (
    <div className="chat-page">
      <div className="container page-wrapper">
        <div className="chat-container glass-card animate-fade-in-up">
          {/* Chat Header */}
          <div className="chat-header">
            <div className="chat-header-info">
              <div className="ai-avatar-wrapper">
                <span className="ai-avatar">✦</span>
                <span className="ai-status" />
              </div>
              <div>
                <h2>Interact AI</h2>
                <p>
                  {loading ? (
                    <span className="typing-indicator">
                      <span>●</span><span>●</span><span>●</span> thinking
                    </span>
                  ) : (
                    "Powered by Gemini • Always ready to help"
                  )}
                </p>
              </div>
            </div>
            <div className="chat-header-actions">
              <span className="badge badge-emerald">Online</span>
            </div>
          </div>

          {/* Messages */}
          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`message ${msg.role === "user" ? "message-user" : "message-ai"} animate-fade-in-up`}
              >
                {msg.role === "ai" && (
                  <div className="message-avatar">✦</div>
                )}
                <div className="message-bubble">
                  <div
                    className="message-text"
                    dangerouslySetInnerHTML={{ __html: renderText(msg.text) }}
                  />
                  <div className="message-time">
                    {msg.time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    {msg.role === "ai" && msg.source && (
                      <span className={`msg-source ${msg.source.includes("gemini") ? "src-gemini" : "src-fallback"}`}>
                        {msg.source.includes("gemini") ? " • ✨ Gemini" : msg.source === "fallback" ? " • 📋 Local" : ""}
                      </span>
                    )}
                  </div>
                </div>
                {msg.role === "user" && (
                  <div className="message-avatar user-msg-avatar">{user?.avatar}</div>
                )}
              </div>
            ))}

            {loading && (
              <div className="message message-ai animate-fade-in">
                <div className="message-avatar">✦</div>
                <div className="message-bubble">
                  <div className="typing-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions */}
          {messages.length <= 2 && (
            <div className="chat-suggestions">
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  className="suggestion-chip"
                  onClick={() => handleSend(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input Bar */}
          <div className="chat-input-bar">
            <button
              className={`voice-btn ${isListening ? "listening" : ""}`}
              onClick={toggleVoice}
              title="Voice input"
            >
              🎙️
            </button>
            <input
              ref={inputRef}
              type="text"
              className="chat-input"
              placeholder="Ask me anything about the event..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
            />
            <button
              className="send-btn"
              onClick={() => handleSend()}
              disabled={!input.trim() || loading}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 2L11 13" />
                <path d="M22 2L15 22L11 13L2 9L22 2Z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .chat-page .page-wrapper {
          display: flex;
          align-items: stretch;
          max-width: 800px;
        }

        .chat-container {
          flex: 1;
          display: flex;
          flex-direction: column;
          height: calc(100vh - 140px);
          overflow: hidden;
          padding: 0;
        }

        /* Header */
        .chat-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 24px;
          border-bottom: 1px solid var(--border-glass);
          background: rgba(255, 255, 255, 0.02);
        }

        .chat-header-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .ai-avatar-wrapper {
          position: relative;
        }

        .ai-avatar {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: var(--gradient-primary);
          font-size: 1.2rem;
          color: white;
          box-shadow: 0 0 20px rgba(139, 92, 246, 0.3);
        }

        .ai-status {
          position: absolute;
          bottom: 0;
          right: 0;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--accent-emerald);
          border: 2px solid var(--bg-primary);
        }

        .chat-header h2 {
          font-family: var(--font-display);
          font-size: 1rem;
          font-weight: 600;
        }

        .chat-header p {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .typing-indicator {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          color: var(--accent-emerald);
        }

        .typing-indicator span {
          animation: pulse-glow 1s ease infinite;
          font-size: 0.5rem;
        }

        .typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
        .typing-indicator span:nth-child(3) { animation-delay: 0.4s; }

        /* Messages */
        .chat-messages {
          flex: 1;
          overflow-y: auto;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .message {
          display: flex;
          gap: 10px;
          max-width: 85%;
          align-items: flex-end;
        }

        .message-user {
          align-self: flex-end;
          flex-direction: row-reverse;
        }

        .message-ai {
          align-self: flex-start;
        }

        .message-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.9rem;
          background: var(--gradient-primary);
          color: white;
          flex-shrink: 0;
        }

        .user-msg-avatar {
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
        }

        .message-bubble {
          padding: 14px 18px;
          border-radius: 18px;
          line-height: 1.6;
          font-size: 0.9rem;
        }

        .message-ai .message-bubble {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid var(--border-glass);
          border-bottom-left-radius: 4px;
        }

        .message-user .message-bubble {
          background: var(--gradient-primary);
          color: white;
          border-bottom-right-radius: 4px;
        }

        .message-text {
          word-wrap: break-word;
        }

        .message-time {
          font-size: 0.65rem;
          color: var(--text-muted);
          margin-top: 6px;
          text-align: right;
        }

        .message-user .message-time {
          color: rgba(255, 255, 255, 0.5);
        }

        .msg-source {
          font-size: 0.6rem;
          font-weight: 600;
          letter-spacing: 0.3px;
        }

        .src-gemini {
          color: var(--accent-emerald);
        }

        .src-fallback {
          color: var(--text-muted);
        }

        /* Typing Dots */
        .typing-dots {
          display: flex;
          gap: 4px;
          padding: 4px 0;
        }

        .typing-dots span {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent-purple);
          animation: typing-bounce 1.2s ease infinite;
        }

        .typing-dots span:nth-child(2) { animation-delay: 0.2s; }
        .typing-dots span:nth-child(3) { animation-delay: 0.4s; }

        @keyframes typing-bounce {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-8px); opacity: 1; }
        }

        /* Suggestions */
        .chat-suggestions {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          padding: 0 24px 16px;
        }

        .suggestion-chip {
          padding: 8px 16px;
          background: rgba(139, 92, 246, 0.1);
          border: 1px solid rgba(139, 92, 246, 0.2);
          border-radius: var(--radius-full);
          font-size: 0.8rem;
          color: var(--accent-purple);
          transition: all var(--transition-base);
        }

        .suggestion-chip:hover {
          background: rgba(139, 92, 246, 0.2);
          border-color: rgba(139, 92, 246, 0.4);
          color: var(--text-primary);
          transform: translateY(-1px);
        }

        /* Input Bar */
        .chat-input-bar {
          display: flex;
          gap: 10px;
          padding: 16px 20px;
          border-top: 1px solid var(--border-glass);
          background: rgba(255, 255, 255, 0.02);
          align-items: center;
        }

        .voice-btn {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          font-size: 1.1rem;
          transition: all var(--transition-base);
          flex-shrink: 0;
        }

        .voice-btn:hover {
          background: rgba(139, 92, 246, 0.15);
          border-color: rgba(139, 92, 246, 0.3);
        }

        .voice-btn.listening {
          background: rgba(244, 63, 94, 0.2);
          border-color: rgba(244, 63, 94, 0.4);
          animation: pulse-glow 1s ease infinite;
        }

        .chat-input {
          flex: 1;
          padding: 12px 18px;
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          border-radius: var(--radius-full);
          color: var(--text-primary);
          font-size: 0.9rem;
          transition: all var(--transition-base);
        }

        .chat-input::placeholder {
          color: var(--text-muted);
        }

        .chat-input:focus {
          border-color: var(--accent-purple);
          box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.15);
        }

        .send-btn {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--gradient-primary);
          color: white;
          transition: all var(--transition-base);
          flex-shrink: 0;
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
        }

        .send-btn:hover:not(:disabled) {
          transform: scale(1.05);
          box-shadow: 0 6px 20px rgba(139, 92, 246, 0.4);
        }

        .send-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
}
