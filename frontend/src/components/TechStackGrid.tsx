import React from "react";
import { motion } from "framer-motion";
import {
  Code,
  Server,
  Layout,
  FileCode,
  Eye,
  Camera,
  Mic,
  Volume2,
  Film,
  Brain,
  Sparkles,
  Zap,
  Globe,
  HardDrive,
  Box,
  ExternalLink,
} from "lucide-react";

export const TechStackGrid: React.FC<{ onOpenDocs: () => void }> = ({
  onOpenDocs,
}) => {
  const techList = [
    {
      name: "Python 3.10+",
      category: "Backend Language",
      icon: Code,
      desc: "Core backend language providing high performance numerical processing and async I/O.",
      color: "#fb923c",
      docs: "https://docs.python.org/3/",
    },
    {
      name: "FastAPI",
      category: "REST Framework",
      icon: Server,
      desc: "Modern, fast, asynchronous web framework with automatic OpenAPI documentation schemas.",
      color: "#00f2fe",
      docs: "https://fastapi.tiangolo.com/",
    },
    {
      name: "React 19",
      category: "Frontend UI Library",
      icon: Layout,
      desc: "Declarative component system for managing real-time video recorder streams and dashboard states.",
      color: "#6366f1",
      docs: "https://react.dev/",
    },
    {
      name: "TypeScript",
      category: "Type Safety",
      icon: FileCode,
      desc: "Strong typing layer across frontend components, evaluation metrics, and API payloads.",
      color: "#38bdf8",
      docs: "https://www.typescriptlang.org/",
    },
    {
      name: "MediaPipe",
      category: "Vision Framework",
      icon: Eye,
      desc: "Google ML solution for real-time 3D facial landmark mesh tracking and pose estimation.",
      color: "#a855f7",
      docs: "https://ai.google.dev/edge/mediapipe/solutions/guide",
    },
    {
      name: "OpenCV",
      category: "Image Processing",
      icon: Camera,
      desc: "Computer vision library for frame-by-frame image matrix transformations and facial bounding.",
      color: "#f472b6",
      docs: "https://opencv.org/",
    },
    {
      name: "OpenAI Whisper",
      category: "Speech Recognition",
      icon: Mic,
      desc: "Automatic speech recognition (ASR) neural model running completely offline on local audio.",
      color: "#34d399",
      docs: "https://github.com/openai/whisper",
    },
    {
      name: "Kokoro TTS",
      category: "Neural Speech Synthesis",
      icon: Volume2,
      desc: "ONNX quantized offline neural TTS delivering human-like voice question readings.",
      color: "#a78bfa",
      docs: "https://github.com/hexgrad/kokoro",
    },
    {
      name: "FFmpeg",
      category: "Multimedia Processing",
      icon: Film,
      desc: "High-speed video decoding, audio stream extraction, and sample rate conversion.",
      color: "#f87171",
      docs: "https://ffmpeg.org/",
    },
    {
      name: "OpenAI GPT-4o",
      category: "Cloud LLM Provider",
      icon: Brain,
      desc: "State-of-the-art conversational evaluator for detailed behavioral STAR answer analysis.",
      color: "#10b981",
      docs: "https://platform.openai.com/docs/",
    },
    {
      name: "Google Gemini 1.5 Pro",
      category: "Cloud LLM Provider",
      icon: Sparkles,
      desc: "Google multimodal AI model for reasoning, STAR structured feedback, and question generation.",
      color: "#818cf8",
      docs: "https://ai.google.dev/",
    },
    {
      name: "Anthropic Claude 3.5",
      category: "Cloud LLM Provider",
      icon: Globe,
      desc: "High-precision analytical LLM for nuanced recruiter communication feedback.",
      color: "#fbbf24",
      docs: "https://docs.anthropic.com/",
    },
    {
      name: "Groq Llama-3",
      category: "Ultra-Fast LLM Inference",
      icon: Zap,
      desc: "LPU inference engine delivering 500+ tokens/sec for near-instant answer scoring.",
      color: "#f43f5e",
      docs: "https://groq.com/",
    },
    {
      name: "Ollama",
      category: "Local LLM Runtime",
      icon: HardDrive,
      desc: "Local LLM runner executing Llama 3 or Mistral offline with zero cloud latency or privacy risk.",
      color: "#c084fc",
      docs: "https://ollama.com/",
    },
    {
      name: "Docker",
      category: "Containerization",
      icon: Box,
      desc: "Pre-built container environment isolating ONNX, FFmpeg, and Python dependencies.",
      color: "#00f2fe",
      docs: "https://www.docker.com/",
    },
  ];

  return (
    <section
      id="tech"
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
        <span className="section-tag">ENGINEERING STACK</span>
        <h2 className="section-title">
          15 Core <span className="gradient-text-aurora">Technologies</span>
        </h2>
        <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
          Built with world-class open-source libraries, computer vision frameworks, neural audio engines, and multi-LLM orchestrators.
        </p>
      </div>

      {/* Grid Layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "1.25rem",
        }}
      >
        {techList.map((tech, idx) => {
          const Icon = tech.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.03 }}
              whileHover={{ y: -5 }}
              className="glass-panel"
              style={{
                padding: "1.5rem",
                borderRadius: "20px",
                border: "1px solid rgba(255, 255, 255, 0.06)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Glow Accent */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "3px",
                  background: tech.color,
                  opacity: 0.8,
                }}
              />

              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "1rem",
                  }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      background: `${tech.color}18`,
                      border: `1px solid ${tech.color}35`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: tech.color,
                    }}
                  >
                    <Icon size={22} />
                  </div>

                  <div>
                    <h3
                      style={{
                        fontFamily: "var(--font-h)",
                        fontSize: "1.1rem",
                        fontWeight: 800,
                        color: "#ffffff",
                      }}
                    >
                      {tech.name}
                    </h3>
                    <div
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.68rem",
                        color: tech.color,
                        fontWeight: 600,
                      }}
                    >
                      {tech.category}
                    </div>
                  </div>
                </div>

                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--text-muted)",
                    lineHeight: 1.5,
                    marginBottom: "1.25rem",
                  }}
                >
                  {tech.desc}
                </p>
              </div>

              <a
                href={tech.docs}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  color: tech.color,
                  textDecoration: "none",
                  paddingTop: "0.75rem",
                  borderTop: "1px solid rgba(255, 255, 255, 0.05)",
                }}
              >
                <span>Documentation</span>
                <ExternalLink size={12} />
              </a>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
