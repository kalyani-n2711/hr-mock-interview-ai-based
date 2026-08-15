import React from "react";
import { motion } from "framer-motion";
import {
  Volume2,
  Mic,
  Eye,
  UserCheck,
  Target,
  Smile,
  Brain,
  Cpu,
  Shield,
  History,
  FileText,
  Lock,
  Download,
  Box,
  Server,
} from "lucide-react";

export const FeaturesGrid: React.FC = () => {
  const features = [
    {
      icon: Volume2,
      title: "Offline Neural TTS (Kokoro)",
      desc: "High-definition ONNX neural voice synthesis for crisp question playback without external API dependencies.",
      badge: "Audio Engine",
      color: "#6366f1",
    },
    {
      icon: Mic,
      title: "Whisper Speech Recognition",
      desc: "Local OpenAI Whisper model converts candidate spoken answers to text with word-level confidence and clarity scores.",
      badge: "Speech STT",
      color: "#00f2fe",
    },
    {
      icon: Eye,
      title: "MediaPipe Face Tracking",
      desc: "Real-time 3D facial landmark mesh tracking computes precise head orientation, gaze direction, and eye contact vectors.",
      badge: "Computer Vision",
      color: "#a855f7",
    },
    {
      icon: UserCheck,
      title: "Posture & Slouch Analysis",
      desc: "Detects shoulders, spine alignment, and movement jitter to ensure confident professional posture throughout the interview.",
      badge: "Vision AI",
      color: "#10b981",
    },
    {
      icon: Target,
      title: "Eye Contact Tracking",
      desc: "Measures percentage of time maintaining eye contact with the camera and flags screen gaze drift intervals.",
      badge: "Gaze Analytics",
      color: "#f43f5e",
    },
    {
      icon: Smile,
      title: "Gesture & Expression Detection",
      desc: "Analyzes facial muscle tension, smile frequency, and natural body language to measure enthusiasm and composure.",
      badge: "Emotion Vision",
      color: "#fb923c",
    },
    {
      icon: Brain,
      title: "STAR Evaluation Framework",
      desc: "Deconstructs candidate answers into Situation, Task, Action, and Result components for structured recruiter rating.",
      badge: "Behavioral AI",
      color: "#38bdf8",
    },
    {
      icon: Cpu,
      title: "Multi-LLM Evaluator",
      desc: "Switch dynamically between OpenAI, Gemini, Groq, Anthropic, or 100% offline Ollama models in real-time.",
      badge: "LLM Orchestrator",
      color: "#c084fc",
    },
    {
      icon: Shield,
      title: "Rules-Based Fallback Evaluator",
      desc: "Deterministic heuristic evaluator ensures instant scoring even if cloud LLM endpoints experience timeouts or rate limits.",
      badge: "Fail-Safe",
      color: "#f87171",
    },
    {
      icon: History,
      title: "Session History Persistence",
      desc: "All mock interview sessions are preserved locally in JSON format for reopening, comparison, and trend tracking.",
      badge: "Local Store",
      color: "#34d399",
    },
    {
      icon: FileText,
      title: "Custom Question Banks",
      desc: "Upload custom plain-text question lists, enter manual topics, or generate domain-tailored questions via AI.",
      badge: "Question Engine",
      color: "#a78bfa",
    },
    {
      icon: Lock,
      title: "Local Storage Privacy",
      desc: "Zero audio or video stream transmission to external cloud services; raw recordings remain on your local device.",
      badge: "Security",
      color: "#fbbf24",
    },
    {
      icon: Download,
      title: "JSON & Multi-Modal Reports",
      desc: "Export comprehensive PDF/JSON report metrics complete with timeline graphs, audio metrics, and improvement recommendations.",
      badge: "Reporting",
      color: "#38bdf8",
    },
    {
      icon: Lock,
      title: "Privacy First Architecture",
      desc: "Designed ground-up for compliance with strict enterprise data privacy rules and zero third-party telemetry.",
      badge: "Enterprise",
      color: "#10b981",
    },
    {
      icon: Box,
      title: "Docker Ready Container",
      desc: "Pre-configured Dockerfile and multi-platform docker-compose for immediate deployment across Linux, Windows, and macOS.",
      badge: "DevOps",
      color: "#f472b6",
    },
    {
      icon: Server,
      title: "FastAPI & React Stack",
      desc: "Modern asynchronous FastAPI python server coupled with TypeScript React 19 frontend for sub-millisecond UI state sync.",
      badge: "Full Stack",
      color: "#6366f1",
    },
  ];

  return (
    <section
      id="features"
      style={{
        padding: "5rem 1.5rem",
        maxWidth: "1380px",
        margin: "0 auto",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Section Header */}
      <div style={{ textAlign: "center", marginBottom: "4rem" }}>
        <span className="section-tag">CAPABILITIES & ENGINE</span>
        <h2 className="section-title">
          Futuristic <span className="gradient-text-cyan">Feature Suite</span>
        </h2>
        <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
          Explore the 16 core neural vision, speech processing, multi-LLM, and privacy modules powering MockMate AI.
        </p>
      </div>

      {/* Grid Layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {features.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.04 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="glass-panel"
              style={{
                padding: "1.75rem",
                borderRadius: "20px",
                position: "relative",
                overflow: "hidden",
                border: "1px solid rgba(255, 255, 255, 0.07)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              {/* Background Accent Glow */}
              <div
                style={{
                  position: "absolute",
                  top: "-40px",
                  right: "-40px",
                  width: "120px",
                  height: "120px",
                  borderRadius: "50%",
                  background: item.color,
                  filter: "blur(60px)",
                  opacity: 0.15,
                  pointerEvents: "none",
                }}
              />

              <div>
                {/* Header Row */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "1.25rem",
                  }}
                >
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "14px",
                      background: `${item.color}15`,
                      border: `1px solid ${item.color}35`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: item.color,
                      boxShadow: `0 0 20px ${item.color}20`,
                    }}
                  >
                    <Icon size={24} />
                  </div>

                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: item.color,
                      background: `${item.color}12`,
                      padding: "4px 10px",
                      borderRadius: "100px",
                      border: `1px solid ${item.color}25`,
                    }}
                  >
                    {item.badge}
                  </span>
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontFamily: "var(--font-h)",
                    fontSize: "1.15rem",
                    fontWeight: 800,
                    color: "#ffffff",
                    marginBottom: "0.6rem",
                  }}
                >
                  {item.title}
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontSize: "0.88rem",
                    color: "var(--text-muted)",
                    lineHeight: 1.6,
                  }}
                >
                  {item.desc}
                </p>
              </div>

              {/* Bottom Card Footer line */}
              <div
                style={{
                  marginTop: "1.5rem",
                  paddingTop: "1rem",
                  borderTop: "1px solid rgba(255, 255, 255, 0.05)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontSize: "0.75rem",
                  color: "var(--text-dim)",
                }}
              >
                <span>Status: Production Active</span>
                <span style={{ color: item.color }}>v2.4 Ready</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
