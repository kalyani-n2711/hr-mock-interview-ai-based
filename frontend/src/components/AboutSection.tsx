import React from "react";
import { motion } from "framer-motion";
import { AlertCircle, Lightbulb, Award, ShieldCheck, Sparkles } from "lucide-react";

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      style={{
        padding: "5rem 1.5rem",
        maxWidth: "1380px",
        margin: "0 auto",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Heading */}
      <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
        <span className="section-tag">MISSION & ARCHITECTURE</span>
        <h2 className="section-title">
          About <span className="gradient-text-indigo">MockMate AI</span>
        </h2>
        <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
          Engineered to bridge the gap between candidate preparation and recruiter standards through offline-first, multi-modal artificial intelligence.
        </p>
      </div>

      {/* Grid: Problem, Solution, Benefits, Objectives */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.75rem",
          marginBottom: "3rem",
        }}
      >
        {/* Problem Card */}
        <motion.div
          whileHover={{ y: -4 }}
          className="glass-panel"
          style={{
            padding: "2rem",
            borderTop: "3px solid #f43f5e",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              background: "rgba(244, 63, 94, 0.12)",
              border: "1px solid rgba(244, 63, 94, 0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#f43f5e",
              marginBottom: "1.25rem",
            }}
          >
            <AlertCircle size={24} />
          </div>
          <h3
            style={{
              fontFamily: "var(--font-h)",
              fontSize: "1.25rem",
              fontWeight: 800,
              color: "#ffffff",
              marginBottom: "0.75rem",
            }}
          >
            The Problem
          </h3>
          <p
            style={{
              fontSize: "0.92rem",
              color: "var(--text-muted)",
              lineHeight: 1.6,
            }}
          >
            Traditional interview preparation relies on self-recording or human coaches. Human review is subjective, expensive, and fails to offer quantitative tracking of non-verbal cues like micro posture changes, eye drift, or speech pace drift.
          </p>
        </motion.div>

        {/* Solution Card */}
        <motion.div
          whileHover={{ y: -4 }}
          className="glass-panel"
          style={{
            padding: "2rem",
            borderTop: "3px solid #00f2fe",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              background: "rgba(0, 242, 254, 0.12)",
              border: "1px solid rgba(0, 242, 254, 0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#00f2fe",
              marginBottom: "1.25rem",
            }}
          >
            <Lightbulb size={24} />
          </div>
          <h3
            style={{
              fontFamily: "var(--font-h)",
              fontSize: "1.25rem",
              fontWeight: 800,
              color: "#ffffff",
              marginBottom: "0.75rem",
            }}
          >
            The Solution
          </h3>
          <p
            style={{
              fontSize: "0.92rem",
              color: "var(--text-muted)",
              lineHeight: 1.6,
            }}
          >
            MockMate AI unifies MediaPipe 3D face mesh tracking, local Whisper speech recognition, Kokoro neural TTS, and STAR LLM evaluation into a cohesive, instant feedback workspace.
          </p>
        </motion.div>

        {/* Benefits Card */}
        <motion.div
          whileHover={{ y: -4 }}
          className="glass-panel"
          style={{
            padding: "2rem",
            borderTop: "3px solid #a855f7",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              background: "rgba(168, 85, 247, 0.12)",
              border: "1px solid rgba(168, 85, 247, 0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#a855f7",
              marginBottom: "1.25rem",
            }}
          >
            <Award size={24} />
          </div>
          <h3
            style={{
              fontFamily: "var(--font-h)",
              fontSize: "1.25rem",
              fontWeight: 800,
              color: "#ffffff",
              marginBottom: "0.75rem",
            }}
          >
            The Benefits
          </h3>
          <p
            style={{
              fontSize: "0.92rem",
              color: "var(--text-muted)",
              lineHeight: 1.6,
            }}
          >
            Candidates gain quantitative metric charts, filler word detection, behavioral STAR score breakdowns, and personalized actionable feedback before high-stakes hiring rounds.
          </p>
        </motion.div>

        {/* Objectives Card */}
        <motion.div
          whileHover={{ y: -4 }}
          className="glass-panel"
          style={{
            padding: "2rem",
            borderTop: "3px solid #10b981",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              background: "rgba(16, 185, 129, 0.12)",
              border: "1px solid rgba(16, 185, 129, 0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#10b981",
              marginBottom: "1.25rem",
            }}
          >
            <ShieldCheck size={24} />
          </div>
          <h3
            style={{
              fontFamily: "var(--font-h)",
              fontSize: "1.25rem",
              fontWeight: 800,
              color: "#ffffff",
              marginBottom: "0.75rem",
            }}
          >
            Offline-First Privacy
          </h3>
          <p
            style={{
              fontSize: "0.92rem",
              color: "var(--text-muted)",
              lineHeight: 1.6,
            }}
          >
            All video and audio streams are processed completely locally on device using ONNX runtime and MediaPipe. Webcams and audio recordings never leave your machine.
          </p>
        </motion.div>
      </div>

      {/* Interactive Feature Architecture Showcase Banner */}
      <div
        className="glass-panel"
        style={{
          padding: "2.5rem",
          borderRadius: "24px",
          background: "linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(0, 242, 254, 0.08) 100%)",
          border: "1px solid rgba(99, 102, 241, 0.3)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "2rem",
          alignItems: "center",
        }}
      >
        <div>
          <div className="badge-neon" style={{ marginBottom: "1rem" }}>
            <Sparkles size={14} />
            <span>Multi-Modal Weighted Scoring Algorithm</span>
          </div>

          <h3
            style={{
              fontFamily: "var(--font-h)",
              fontSize: "1.8rem",
              fontWeight: 800,
              color: "#ffffff",
              marginBottom: "1rem",
              lineHeight: 1.2,
            }}
          >
            Balanced 60/40 Audio-Visual Evaluation
          </h3>

          <p
            style={{
              fontSize: "0.95rem",
              color: "var(--text-muted)",
              lineHeight: 1.6,
              marginBottom: "1.5rem",
            }}
          >
            Recruiters judge candidates on both content and non-verbal presence. MockMate AI applies mathematical weightings to match real interviewer standards:
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#f8fafc" }}>
              <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#6366f1", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.7rem", fontWeight: 800 }}>✓</div>
              <span style={{ fontSize: "0.9rem", fontWeight: 600 }}>60% Speech & STAR Structure (Whisper + LLM)</span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#f8fafc" }}>
              <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#00f2fe", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.7rem", fontWeight: 800 }}>✓</div>
              <span style={{ fontSize: "0.9rem", fontWeight: 600 }}>40% Computer Vision Cues (MediaPipe + Posture + Eye Contact)</span>
            </div>
          </div>
        </div>

        {/* Visual Progress Bar Breakdown */}
        <div
          style={{
            background: "rgba(15, 23, 42, 0.8)",
            padding: "1.75rem",
            borderRadius: "18px",
            border: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          <div style={{ marginBottom: "1.25rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", fontWeight: 600, color: "#ffffff", marginBottom: "6px" }}>
              <span>Audio Analysis Weight</span>
              <span style={{ color: "#6366f1" }}>60%</span>
            </div>
            <div style={{ height: "8px", background: "rgba(255,255,255,0.1)", borderRadius: "4px", overflow: "hidden" }}>
              <div style={{ width: "60%", height: "100%", background: "linear-gradient(90deg, #6366f1, #818cf8)", borderRadius: "4px" }} />
            </div>
          </div>

          <div style={{ marginBottom: "1.25rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", fontWeight: 600, color: "#ffffff", marginBottom: "6px" }}>
              <span>Video & Body Vision Weight</span>
              <span style={{ color: "#00f2fe" }}>40%</span>
            </div>
            <div style={{ height: "8px", background: "rgba(255,255,255,0.1)", borderRadius: "4px", overflow: "hidden" }}>
              <div style={{ width: "40%", height: "100%", background: "linear-gradient(90deg, #00f2fe, #4facfe)", borderRadius: "4px" }} />
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "1rem", borderTop: "1px solid rgba(255,255,255,0.08)", fontSize: "0.8rem", color: "var(--text-muted)" }}>
            <span>Privacy Security Status:</span>
            <span style={{ color: "#34d399", fontWeight: 700 }}>100% Encrypted & Local</span>
          </div>
        </div>
      </div>
    </section>
  );
};
