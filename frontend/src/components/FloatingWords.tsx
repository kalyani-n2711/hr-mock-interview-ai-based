import React from "react";
import { motion } from "framer-motion";

const aiWords = [
  { text: "Interview", top: "12%", left: "8%", delay: 0, duration: 18, color: "#818cf8" },
  { text: "Vision", top: "25%", right: "12%", delay: 2, duration: 22, color: "#38bdf8" },
  { text: "Speech", top: "45%", left: "5%", delay: 4, duration: 20, color: "#c084fc" },
  { text: "Whisper", top: "68%", right: "8%", delay: 1, duration: 24, color: "#34d399" },
  { text: "MediaPipe", top: "82%", left: "12%", delay: 3, duration: 19, color: "#f472b6" },
  { text: "FastAPI", top: "18%", left: "75%", delay: 5, duration: 21, color: "#fb923c" },
  { text: "React", top: "38%", right: "30%", delay: 2, duration: 25, color: "#38bdf8" },
  { text: "Gemini", top: "58%", left: "28%", delay: 6, duration: 23, color: "#818cf8" },
  { text: "OpenAI", top: "75%", right: "35%", delay: 4, duration: 17, color: "#34d399" },
  { text: "Groq", top: "32%", left: "45%", delay: 3, duration: 26, color: "#f87171" },
  { text: "Anthropic", top: "88%", right: "20%", delay: 1, duration: 22, color: "#fbbf24" },
  { text: "Ollama", top: "8%", right: "45%", delay: 7, duration: 20, color: "#a78bfa" },
  { text: "STAR", top: "50%", left: "80%", delay: 0, duration: 19, color: "#38bdf8" },
];

export const FloatingWords: React.FC = () => {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
    >
      {aiWords.map((word, idx) => (
        <motion.span
          key={idx}
          style={{
            position: "absolute",
            top: word.top,
            left: word.left,
            right: word.right,
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            fontWeight: 700,
            letterSpacing: "0.15em",
            color: word.color,
            opacity: 0.18,
            padding: "4px 10px",
            borderRadius: "6px",
            border: `1px solid ${word.color}33`,
            background: "rgba(15, 23, 42, 0.3)",
            backdropFilter: "blur(4px)",
            textTransform: "uppercase",
            boxShadow: `0 0 15px ${word.color}22`,
          }}
          animate={{
            y: [0, -25, 0, 25, 0],
            x: [0, 15, 0, -15, 0],
            opacity: [0.12, 0.25, 0.12],
          }}
          transition={{
            duration: word.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: word.delay,
          }}
        >
          {word.text}
        </motion.span>
      ))}
    </div>
  );
};
