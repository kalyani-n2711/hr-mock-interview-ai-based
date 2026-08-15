import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Monitor,
  Layout,
  Server,
  Cpu,
  Brain,
  HardDrive,
  CheckCircle,
} from "lucide-react";

export const ArchitectureDiagram: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<string>("fastapi");

  const nodes = [
    {
      id: "browser",
      category: "CLIENT LAYER",
      title: "Browser Client",
      icon: Monitor,
      tech: "HTML5 MediaRecorder & Web Audio",
      desc: "Captures microphone and webcam binary streams directly in browser memory without sending raw video to external servers.",
      color: "#38bdf8",
      connections: ["react"],
    },
    {
      id: "react",
      category: "FRONTEND FRAMEWORK",
      title: "React 19 Frontend",
      icon: Layout,
      tech: "TypeScript, Vite, Recharts, Framer Motion",
      desc: "Renders real-time visualizer dashboards, STAR score progress bars, question selection panels, and session history management.",
      color: "#6366f1",
      connections: ["fastapi"],
    },
    {
      id: "fastapi",
      category: "BACKEND GATEWAY",
      title: "FastAPI REST Server",
      icon: Server,
      tech: "Python 3.10+, Uvicorn, Async Router",
      desc: "High-performance asynchronous REST API gateway routing requests between audio analysis, video vision processing, and LLM evaluation modules.",
      color: "#a855f7",
      connections: ["modules"],
    },
    {
      id: "modules",
      category: "CORE MODULES",
      title: "Analyzer Subsystems",
      icon: Cpu,
      tech: "Audio, Video, Vision, LLM, Reports",
      desc: "Decoupled pipeline modules: AudioAnalyzer for pitch/speed, VideoAnalyzer for MediaPipe vision, AnswerEvaluator for LLM scoring, and CombinedAnalyzer for weighted composite reports.",
      color: "#00f2fe",
      connections: ["models"],
    },
    {
      id: "models",
      category: "NEURAL MODELS",
      title: "ML & AI Models",
      icon: Brain,
      tech: "Whisper STT, MediaPipe Vision, Kokoro TTS",
      desc: "Local machine learning inference engines: OpenAI Whisper for local STT transcription, MediaPipe for 3D face mesh posture vision, and Kokoro ONNX for local voice TTS.",
      color: "#10b981",
      connections: ["storage"],
    },
    {
      id: "storage",
      category: "PERSISTENCE LAYER",
      title: "Local Session Storage",
      icon: HardDrive,
      tech: "Disk File System, JSON Schema",
      desc: "Saves complete interview report sessions to local data/sessions/ in structured JSON format for persistent reopening, review, and progress analytics.",
      color: "#fb923c",
      connections: [],
    },
  ];

  const activeData = nodes.find((n) => n.id === selectedNode) || nodes[2];

  return (
    <section
      id="architecture"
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
        <span className="section-tag">SYSTEM BLUEPRINT</span>
        <h2 className="section-title">
          Interactive <span className="gradient-text-indigo">System Architecture</span>
        </h2>
        <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
          Click or hover over any node in the dataflow pipeline to inspect technical specifications and interactions.
        </p>
      </div>

      {/* Main Diagram Area */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "2.5rem",
          alignItems: "start",
        }}
      >
        {/* Left Side: Pipeline Map */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            position: "relative",
          }}
        >
          {nodes.map((node, index) => {
            const Icon = node.icon;
            const isSelected = selectedNode === node.id;
            return (
              <React.Fragment key={node.id}>
                <motion.div
                  whileHover={{ x: 6 }}
                  onClick={() => setSelectedNode(node.id)}
                  className="glass-panel"
                  style={{
                    padding: "1.25rem 1.5rem",
                    borderRadius: "16px",
                    border: isSelected ? `1px solid ${node.color}` : "1px solid rgba(255, 255, 255, 0.08)",
                    background: isSelected
                      ? `linear-gradient(135deg, ${node.color}20 0%, rgba(15, 23, 42, 0.9) 100%)`
                      : "rgba(15, 23, 42, 0.6)",
                    cursor: "pointer",
                    boxShadow: isSelected ? `0 0 25px ${node.color}30` : "none",
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                  }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      background: `${node.color}20`,
                      border: `1px solid ${node.color}44`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: node.color,
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={22} />
                  </div>

                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        color: node.color,
                        letterSpacing: "0.08em",
                      }}
                    >
                      {node.category}
                    </div>

                    <div
                      style={{
                        fontFamily: "var(--font-h)",
                        fontSize: "1.1rem",
                        fontWeight: 800,
                        color: "#ffffff",
                      }}
                    >
                      {node.title}
                    </div>

                    <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                      {node.tech}
                    </div>
                  </div>

                  <div
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      color: isSelected ? node.color : "var(--text-dim)",
                    }}
                  >
                    {isSelected ? "ACTIVE" : "INSPECT"}
                  </div>
                </motion.div>

                {/* Connector Arrow */}
                {index < nodes.length - 1 && (
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      margin: "-4px 0",
                    }}
                  >
                    <div
                      style={{
                        width: "2px",
                        height: "20px",
                        background: `linear-gradient(to bottom, ${node.color}, ${nodes[index + 1].color})`,
                        opacity: 0.5,
                      }}
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Right Side: Selected Component Spec Sheet */}
        <motion.div
          key={activeData.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="glass-panel"
          style={{
            padding: "2.5rem",
            borderRadius: "24px",
            border: `1px solid ${activeData.color}55`,
            position: "sticky",
            top: "100px",
            boxShadow: `0 20px 50px -15px ${activeData.color}25`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              marginBottom: "1.5rem",
            }}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "16px",
                background: `${activeData.color}20`,
                border: `1px solid ${activeData.color}55`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: activeData.color,
                boxShadow: `0 0 25px ${activeData.color}35`,
              }}
            >
              {React.createElement(activeData.icon, { size: 28 })}
            </div>

            <div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: activeData.color,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                {activeData.category}
              </span>
              <h3
                style={{
                  fontFamily: "var(--font-h)",
                  fontSize: "1.6rem",
                  fontWeight: 800,
                  color: "#ffffff",
                }}
              >
                {activeData.title}
              </h3>
            </div>
          </div>

          <div
            style={{
              background: "rgba(0, 0, 0, 0.4)",
              padding: "1rem 1.25rem",
              borderRadius: "12px",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              marginBottom: "1.5rem",
            }}
          >
            <div
              style={{
                fontSize: "0.72rem",
                color: "var(--text-muted)",
                textTransform: "uppercase",
                fontFamily: "var(--font-mono)",
                marginBottom: "4px",
              }}
            >
              TECHNOLOGY STACK
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.92rem",
                fontWeight: 600,
                color: "#00f2fe",
              }}
            >
              {activeData.tech}
            </div>
          </div>

          <p
            style={{
              fontSize: "0.98rem",
              color: "var(--text-muted)",
              lineHeight: 1.7,
              marginBottom: "1.75rem",
            }}
          >
            {activeData.desc}
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              paddingTop: "1.25rem",
              borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "0.85rem",
                color: "var(--text-main)",
              }}
            >
              <CheckCircle size={16} color="#34d399" />
              <span>Decoupled Asynchronous API Interfaces</span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "0.85rem",
                color: "var(--text-main)",
              }}
            >
              <CheckCircle size={16} color="#34d399" />
              <span>Zero External Network Dependency in Offline Mode</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
