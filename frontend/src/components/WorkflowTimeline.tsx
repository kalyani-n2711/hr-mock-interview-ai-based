import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  HelpCircle,
  Volume2,
  Video,
  Mic,
  Eye,
  Brain,
  BarChart3,
  HardDrive,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export const WorkflowTimeline: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      step: 1,
      title: "Question Generation",
      icon: HelpCircle,
      subtitle: "Custom, Uploaded, or AI LLM Prompting",
      details:
        "Questions are loaded from plain text files, entered manually, or dynamically generated using the target role and domain parameters.",
      color: "#6366f1",
      badge: "INPUT PHASE",
    },
    {
      step: 2,
      title: "Voice Synthesis",
      icon: Volume2,
      subtitle: "Kokoro Neural ONNX TTS Engine",
      details:
        "Questions are converted into natural speech WAV streams completely offline via Kokoro ONNX runtime with voice timbre controls.",
      color: "#00f2fe",
      badge: "TTS AUDIO",
    },
    {
      step: 3,
      title: "Video Recording",
      icon: Video,
      subtitle: "Webcam & Microphone MediaStream Capture",
      details:
        "High-definition video and audio streams are recorded directly in-browser using HTML5 MediaRecorder API with zero cloud uploads.",
      color: "#a855f7",
      badge: "CAPTURE",
    },
    {
      step: 4,
      title: "Whisper Transcription",
      icon: Mic,
      subtitle: "Local OpenAI Whisper Speech-to-Text",
      details:
        "Recorded audio is extracted via FFmpeg and transcribed locally using OpenAI Whisper to generate text with WPM and filler word counts.",
      color: "#34d399",
      badge: "SPEECH STT",
    },
    {
      step: 5,
      title: "MediaPipe Analysis",
      icon: Eye,
      subtitle: "3D Face Mesh & Posture Vision Pipeline",
      details:
        "Processes frame-by-frame posture drift, head rotation, eye contact percentage, and facial composure metrics in real-time.",
      color: "#10b981",
      badge: "VISION AI",
    },
    {
      step: 6,
      title: "LLM STAR Evaluation",
      icon: Brain,
      subtitle: "Behavioral STAR Analysis",
      details:
        "Transcripts are analyzed by selected LLM (OpenAI, Gemini, Groq, Anthropic, or Ollama) to score Situation, Task, Action, and Result components.",
      color: "#c084fc",
      badge: "BEHAVIORAL",
    },
    {
      step: 7,
      title: "Dashboard Results",
      icon: BarChart3,
      subtitle: "Unified Multi-Modal Score Report",
      details:
        "Calculates 60% audio + 40% video composite score, rendering interactive radar charts, timeline graphs, and improvement suggestions.",
      color: "#f43f5e",
      badge: "REPORT",
    },
    {
      step: 8,
      title: "History Storage",
      icon: HardDrive,
      subtitle: "Local Disk Session Persistence",
      details:
        "Saves JSON metadata and evaluation metrics to data/sessions/ on disk, allowing candidates to track progress over time.",
      color: "#fb923c",
      badge: "PERSISTENCE",
    },
  ];

  return (
    <section
      id="workflow"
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
        <span className="section-tag">EXECUTION PIPELINE</span>
        <h2 className="section-title">
          Interactive <span className="gradient-text-aurora">8-Step Workflow</span>
        </h2>
        <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
          From initial question selection to offline vision processing, Whisper transcription, and local disk session persistence.
        </p>
      </div>

      {/* Interactive Step Selector Tabs */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "8px",
          marginBottom: "3rem",
        }}
      >
        {steps.map((s, idx) => (
          <button
            key={idx}
            onClick={() => setActiveStep(idx)}
            style={{
              background: activeStep === idx ? `${s.color}22` : "rgba(255, 255, 255, 0.03)",
              border: activeStep === idx ? `1px solid ${s.color}` : "1px solid rgba(255, 255, 255, 0.08)",
              color: activeStep === idx ? "#ffffff" : "var(--text-muted)",
              padding: "8px 16px",
              borderRadius: "100px",
              fontSize: "0.85rem",
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "all 0.2s ease",
            }}
          >
            <span
              style={{
                width: "20px",
                height: "20px",
                borderRadius: "50%",
                background: s.color,
                color: "#ffffff",
                fontSize: "0.72rem",
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {s.step}
            </span>
            <span>{s.title}</span>
          </button>
        ))}
      </div>

      {/* Active Step Highlight Card */}
      <motion.div
        key={activeStep}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="glass-panel"
        style={{
          padding: "2.5rem",
          borderRadius: "24px",
          border: `1px solid ${steps[activeStep].color}55`,
          boxShadow: `0 15px 40px -10px ${steps[activeStep].color}25`,
          marginBottom: "4rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "2rem",
          alignItems: "center",
        }}
      >
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "4px 12px",
              borderRadius: "100px",
              background: `${steps[activeStep].color}18`,
              border: `1px solid ${steps[activeStep].color}44`,
              color: steps[activeStep].color,
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              fontWeight: 700,
              marginBottom: "1.25rem",
            }}
          >
            <Sparkles size={14} />
            <span>STEP {steps[activeStep].step} OF 8 — {steps[activeStep].badge}</span>
          </div>

          <h3
            style={{
              fontFamily: "var(--font-h)",
              fontSize: "2rem",
              fontWeight: 800,
              color: "#ffffff",
              marginBottom: "0.5rem",
            }}
          >
            {steps[activeStep].title}
          </h3>

          <div
            style={{
              fontSize: "1.1rem",
              fontWeight: 600,
              color: steps[activeStep].color,
              marginBottom: "1.25rem",
            }}
          >
            {steps[activeStep].subtitle}
          </div>

          <p
            style={{
              fontSize: "1rem",
              color: "var(--text-muted)",
              lineHeight: 1.7,
              marginBottom: "1.5rem",
            }}
          >
            {steps[activeStep].details}
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "0.85rem",
              color: "#34d399",
              fontWeight: 600,
            }}
          >
            <CheckCircle2 size={16} />
            <span>Execution Latency: Sub-100ms async stream</span>
          </div>
        </div>

        {/* Animated Visual Flow Node */}
        <div
          style={{
            background: "rgba(5, 7, 13, 0.8)",
            padding: "2rem",
            borderRadius: "20px",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "20px",
              background: `${steps[activeStep].color}20`,
              border: `1px solid ${steps[activeStep].color}55`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: steps[activeStep].color,
              marginBottom: "1.25rem",
              boxShadow: `0 0 30px ${steps[activeStep].color}30`,
            }}
          >
            {React.createElement(steps[activeStep].icon, { size: 36 })}
          </div>

          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.82rem",
              color: "var(--text-muted)",
              marginBottom: "6px",
            }}
          >
            COMPONENT_ID: {steps[activeStep].title.toUpperCase().replace(/ /g, "_")}
          </div>

          <div
            style={{
              fontSize: "0.78rem",
              color: "#00f2fe",
              background: "rgba(0, 242, 254, 0.1)",
              padding: "4px 12px",
              borderRadius: "100px",
              border: "1px solid rgba(0, 242, 254, 0.25)",
            }}
          >
            Local Fast Execution Active
          </div>
        </div>
      </motion.div>

      {/* Full Flow Sequence Timeline Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "1.25rem",
        }}
      >
        {steps.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={idx}
              whileHover={{ y: -4 }}
              onClick={() => setActiveStep(idx)}
              className="glass-panel"
              style={{
                padding: "1.25rem",
                borderRadius: "16px",
                border: activeStep === idx ? `1px solid ${item.color}` : "1px solid rgba(255, 255, 255, 0.06)",
                cursor: "pointer",
                position: "relative",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "0.75rem",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.75rem",
                    fontWeight: 800,
                    color: item.color,
                  }}
                >
                  STEP 0{item.step}
                </span>

                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    background: `${item.color}15`,
                    color: item.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon size={18} />
                </div>
              </div>

              <div
                style={{
                  fontFamily: "var(--font-h)",
                  fontSize: "1rem",
                  fontWeight: 700,
                  color: "#ffffff",
                  marginBottom: "0.25rem",
                }}
              >
                {item.title}
              </div>

              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                {item.subtitle}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
