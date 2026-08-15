import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Video,
  Mic,
  Eye,
  Activity,
  Brain,
  Shield,
  CheckCircle2,
  Play,
  Zap,
  TrendingUp,
  Cpu,
} from "lucide-react";

interface HeroSectionProps {
  onStartInterview: () => void;
  onViewDemo: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartInterview,
  onViewDemo,
}) => {
  return (
    <section
      id="home"
      style={{
        position: "relative",
        padding: "4rem 1.5rem 6rem",
        maxWidth: "1380px",
        margin: "0 auto",
        zIndex: 1,
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          gap: "3.5rem",
          alignItems: "center",
        }}
      >
        {/* Left Side Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Badge */}
          <div className="badge-neon" style={{ marginBottom: "1.5rem" }}>
            <span className="glow-dot" />
            <span>Unified Multi-Modal AI Interview Platform</span>
          </div>

          {/* Main Headline */}
          <h1
            style={{
              fontFamily: "var(--font-h)",
              fontSize: "clamp(2.5rem, 4.5vw, 4rem)",
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#ffffff",
              marginBottom: "1.5rem",
            }}
          >
            AI Interview Coach That Evaluates{" "}
            <span className="gradient-text-aurora">What Recruiters Actually Notice</span>
          </h1>

          {/* Subheading text */}
          <p
            style={{
              fontSize: "1.15rem",
              color: "var(--text-muted)",
              lineHeight: 1.6,
              marginBottom: "2rem",
              maxWidth: "580px",
            }}
          >
            MockMate AI combines real-time facial landmark vision, local neural speech processing, offline voice synthesis, and multi-LLM STAR analysis to deliver recruiter-grade interview feedback.
          </p>

          {/* Subheading Bullet Points */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
              gap: "10px",
              marginBottom: "2.5rem",
            }}
          >
            {[
              { icon: Mic, text: "Audio Analysis" },
              { icon: Video, text: "Video Analysis" },
              { icon: Eye, text: "Computer Vision" },
              { icon: Cpu, text: "Whisper Transcription" },
              { icon: Brain, text: "Multi LLM Evaluation" },
              { icon: TrendingUp, text: "STAR Evaluation" },
              { icon: Shield, text: "Privacy First" },
            ].map((bullet, idx) => {
              return (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    color: "var(--text-main)",
                    background: "rgba(255, 255, 255, 0.03)",
                    padding: "6px 12px",
                    borderRadius: "8px",
                    border: "1px solid rgba(255, 255, 255, 0.06)",
                  }}
                >
                  <CheckCircle2 size={15} color="#00f2fe" />
                  <span>{bullet.text}</span>
                </div>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
            <button
              onClick={onStartInterview}
              className="btn-futuristic"
              style={{ padding: "14px 32px", fontSize: "1rem" }}
            >
              <Sparkles size={18} />
              <span>Start Mock Interview</span>
            </button>

            <button
              onClick={onViewDemo}
              className="btn-secondary-futuristic"
              style={{ padding: "14px 28px", fontSize: "0.95rem" }}
            >
              <Play size={16} fill="currentColor" />
              <span>View Demo</span>
            </button>
          </div>
        </motion.div>

        {/* Right Side: Animated 3D Futuristic Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          style={{ position: "relative" }}
        >
          {/* Main Dashboard Card */}
          <div
            className="glass-panel"
            style={{
              padding: "1.5rem",
              borderRadius: "24px",
              border: "1px solid rgba(99, 102, 241, 0.3)",
              boxShadow: "0 20px 60px -15px rgba(99, 102, 241, 0.25)",
              background: "linear-gradient(145deg, rgba(15, 23, 42, 0.95) 0%, rgba(10, 15, 30, 0.98) 100%)",
            }}
          >
            {/* Top Bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: "1rem",
                marginBottom: "1.25rem",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ display: "flex", gap: "6px" }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#f43f5e" }} />
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#fbbf24" }} />
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#10b981" }} />
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.75rem",
                    color: "var(--text-muted)",
                  }}
                >
                  LIVE_ANALYZER_ENGINE_V2.4
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "0.75rem",
                  color: "#00f2fe",
                  background: "rgba(0, 242, 254, 0.1)",
                  padding: "3px 10px",
                  borderRadius: "100px",
                  border: "1px solid rgba(0, 242, 254, 0.3)",
                }}
              >
                <Zap size={12} />
                <span>MediaPipe & Whisper Active</span>
              </div>
            </div>

            {/* Inner Dashboard Content */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "1.25rem",
              }}
            >
              {/* Floating Simulated Webcam Box */}
              <div
                style={{
                  position: "relative",
                  borderRadius: "16px",
                  overflow: "hidden",
                  background: "#080c16",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  height: "210px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* Simulated Webcam Mesh overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "radial-gradient(circle at 50% 45%, rgba(99, 102, 241, 0.25) 0%, transparent 60%)",
                  }}
                />

                {/* Facial Mesh Simulation */}
                <svg
                  width="130"
                  height="130"
                  viewBox="0 0 100 100"
                  style={{ opacity: 0.85, zIndex: 1 }}
                >
                  <ellipse cx="50" cy="50" rx="32" ry="40" fill="none" stroke="#00f2fe" strokeWidth="1" strokeDasharray="3 3" />
                  <circle cx="38" cy="42" r="4" fill="#6366f1" />
                  <circle cx="62" cy="42" r="4" fill="#6366f1" />
                  <path d="M50 42 L50 55 L46 58" fill="none" stroke="#00f2fe" strokeWidth="1.5" />
                  <path d="M38 68 Q50 76 62 68" fill="none" stroke="#34d399" strokeWidth="2" />
                  <line x1="38" y1="42" x2="62" y2="42" stroke="#818cf8" strokeWidth="0.8" />
                  <line x1="38" y1="42" x2="50" y2="55" stroke="#818cf8" strokeWidth="0.8" />
                  <line x1="62" y1="42" x2="50" y2="55" stroke="#818cf8" strokeWidth="0.8" />
                </svg>

                {/* Status Overlay Badges */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 10,
                    left: 10,
                    right: 10,
                    display: "flex",
                    justifyContent: "space-between",
                    zIndex: 2,
                  }}
                >
                  <div
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      background: "rgba(16, 185, 129, 0.2)",
                      border: "1px solid rgba(16, 185, 129, 0.4)",
                      color: "#34d399",
                      padding: "2px 8px",
                      borderRadius: "6px",
                    }}
                  >
                    Eye Contact: 94%
                  </div>

                  <div
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      background: "rgba(99, 102, 241, 0.2)",
                      border: "1px solid rgba(99, 102, 241, 0.4)",
                      color: "#a5b4fc",
                      padding: "2px 8px",
                      borderRadius: "6px",
                    }}
                  >
                    Posture: Centered
                  </div>
                </div>
              </div>

              {/* Real-time Circular Score & Live Audio Analytics */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "10px",
                }}
              >
                {/* Circular Overall Score Card */}
                <div
                  style={{
                    background: "rgba(255, 255, 255, 0.02)",
                    borderRadius: "14px",
                    padding: "1rem",
                    border: "1px solid rgba(255, 255, 255, 0.05)",
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                  }}
                >
                  {/* Gauge Circle */}
                  <div style={{ position: "relative", width: 64, height: 64 }}>
                    <svg width="64" height="64" viewBox="0 0 36 36">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.1)"
                        strokeWidth="3.5"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="url(#scoreGrad)"
                        strokeWidth="3.5"
                        strokeDasharray="92, 100"
                      />
                      <defs>
                        <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#00f2fe" />
                          <stop offset="100%" stopColor="#6366f1" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: "var(--font-h)",
                        fontWeight: 800,
                        fontSize: "0.95rem",
                        color: "#ffffff",
                      }}
                    >
                      92%
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", textTransform: "uppercase" }}>
                      OVERALL MATCH SCORE
                    </div>
                    <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "#34d399" }}>
                      High Readiness
                    </div>
                    <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
                      STAR Structure: Exceptional
                    </div>
                  </div>
                </div>

                {/* Animated Audio Waveform Box */}
                <div
                  style={{
                    background: "rgba(255, 255, 255, 0.02)",
                    borderRadius: "14px",
                    padding: "0.85rem 1rem",
                    border: "1px solid rgba(255, 255, 255, 0.05)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "0.72rem",
                      color: "var(--text-muted)",
                      marginBottom: "6px",
                    }}
                  >
                    <span>WHISPER VOICE STREAM</span>
                    <span style={{ color: "#00f2fe" }}>142 WPM</span>
                  </div>

                  {/* Animated Wave Bars */}
                  <div style={{ display: "flex", alignItems: "center", gap: "3px", height: "30px" }}>
                    {[35, 60, 90, 45, 80, 100, 70, 50, 85, 95, 40, 65, 85, 55, 75, 40].map((h, i) => (
                      <motion.div
                        key={i}
                        animate={{ height: [`${h * 0.3}%`, `${h}%`, `${h * 0.4}%`] }}
                        transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.08 }}
                        style={{
                          flex: 1,
                          background: i % 2 === 0 ? "#6366f1" : "#00f2fe",
                          borderRadius: "4px",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Live Transcript Preview Box */}
            <div
              style={{
                marginTop: "1.25rem",
                padding: "0.85rem 1rem",
                borderRadius: "12px",
                background: "rgba(0, 0, 0, 0.4)",
                border: "1px solid rgba(255, 255, 255, 0.06)",
                fontFamily: "var(--font-mono)",
                fontSize: "0.78rem",
                color: "var(--text-muted)",
                lineHeight: 1.5,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#a5b4fc", marginBottom: "4px" }}>
                <Activity size={13} />
                <span style={{ fontWeight: 600 }}>TRANSCRIPT:</span>
              </div>
              <p>
                "In my previous role, I spearheaded a microservices refactoring project that reduced backend response latency by 42%..."
              </p>
            </div>
          </div>

          {/* Floating Holographic Glass Badge 1 */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: "absolute",
              top: "-20px",
              right: "-20px",
              background: "rgba(15, 23, 42, 0.9)",
              border: "1px solid rgba(0, 242, 254, 0.4)",
              backdropFilter: "blur(16px)",
              padding: "10px 16px",
              borderRadius: "14px",
              boxShadow: "0 10px 30px rgba(0, 242, 254, 0.2)",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <Brain size={20} color="#00f2fe" />
            <div>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>MULTI-LLM ENGINE</div>
              <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#ffffff" }}>
                5 AI Models Supported
              </div>
            </div>
          </motion.div>

          {/* Floating Holographic Glass Badge 2 */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            style={{
              position: "absolute",
              bottom: "-25px",
              left: "-15px",
              background: "rgba(15, 23, 42, 0.9)",
              border: "1px solid rgba(168, 85, 247, 0.4)",
              backdropFilter: "blur(16px)",
              padding: "10px 16px",
              borderRadius: "14px",
              boxShadow: "0 10px 30px rgba(168, 85, 247, 0.2)",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <Shield size={20} color="#a855f7" />
            <div>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>LOCAL PRIVACY</div>
              <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#ffffff" }}>
                100% On-Device Processing
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
