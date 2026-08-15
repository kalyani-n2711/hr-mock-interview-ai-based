import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Copy, Check } from "lucide-react";

export const DocumentationSection: React.FC = () => {
  const [openEndpoint, setOpenEndpoint] = useState<string>("/api/video/analyze");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const endpoints = [
    {
      path: "/api/video/analyze",
      method: "POST",
      summary: "Analyze video frame stream for MediaPipe face tracking, posture, & eye contact.",
      requestJson: `{
  "file": "blob:http://localhost:3000/media-stream-4901",
  "min_detection_confidence": 0.5,
  "min_tracking_confidence": 0.5
}`,
      responseJson: `{
  "status": "success",
  "metrics": {
    "eye_contact_percentage": 94.2,
    "head_orientation": { "pitch": 0.4, "yaw": -1.2, "roll": 0.1 },
    "posture_status": "CENTERED_IDEAL",
    "posture_score": 92.0,
    "landmarks_detected": 468
  }
}`,
    },
    {
      path: "/api/tts/speak",
      method: "POST",
      summary: "Synthesize plain text interview question into neural WAV audio bytes.",
      requestJson: `{
  "text": "Tell me about a time when you had to handle a critical backend outage under pressure.",
  "voice": "af_heart",
  "speed": 1.0
}`,
      responseJson: `{
  "audio_format": "audio/wav",
  "sample_rate": 24000,
  "duration_seconds": 4.82,
  "voice_model": "kokoro-v1.0.onnx"
}`,
    },
    {
      path: "/api/interview/questions",
      method: "POST",
      summary: "Generate or retrieve domain-tailored HR mock interview questions.",
      requestJson: `{
  "category": "Behavioral",
  "question_count": 5,
  "custom_questions": ["What is your biggest weakness?"],
  "llm_provider": "auto"
}`,
      responseJson: `{
  "session_id": "session_20260802_194012",
  "questions": [
    "Tell me about a project where you took leadership initiative.",
    "How do you resolve architectural disagreements with senior peers?",
    "What is your biggest weakness?"
  ]
}`,
    },
    {
      path: "/api/history",
      method: "GET",
      summary: "List all persistent interview report JSON sessions saved on disk.",
      requestJson: `// Query Parameters: ?limit=20&sort=desc`,
      responseJson: `{
  "total_sessions": 14,
  "sessions": [
    {
      "id": "session_20260802_182045",
      "timestamp": "2026-08-02T18:20:45Z",
      "overall_score": 92,
      "questions_count": 5,
      "provider_used": "groq"
    }
  ]
}`,
    },
    {
      path: "/api/settings",
      method: "POST",
      summary: "Configure active LLM provider keys and system execution parameters.",
      requestJson: `{
  "active_provider": "ollama",
  "ollama_host": "http://localhost:11434",
  "video_weight": 0.4,
  "audio_weight": 0.6
}`,
      responseJson: `{
  "status": "updated",
  "config": {
    "active_provider": "ollama",
    "video_weight": 0.4,
    "audio_weight": 0.6,
    "ollama_connected": true
  }
}`,
    },
  ];

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section
      id="docs"
      style={{
        padding: "5rem 1.5rem",
        maxWidth: "1380px",
        margin: "0 auto",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "4rem" }}>
        <span className="section-tag">DEVELOPER INTERFACES</span>
        <h2 className="section-title">
          FastAPI REST <span className="gradient-text-indigo">Documentation</span>
        </h2>
        <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
          Inspect request schemas and response payloads for MockMate AI core endpoints.
        </p>
      </div>

      {/* Accordion List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        {endpoints.map((ep) => {
          const isOpen = openEndpoint === ep.path;
          return (
            <div
              key={ep.path}
              className="glass-panel"
              style={{
                borderRadius: "20px",
                border: isOpen ? "1px solid rgba(99, 102, 241, 0.4)" : "1px solid rgba(255, 255, 255, 0.08)",
                overflow: "hidden",
              }}
            >
              {/* Header Accordion Toggle */}
              <button
                onClick={() => setOpenEndpoint(isOpen ? "" : ep.path)}
                style={{
                  width: "100%",
                  padding: "1.5rem 1.75rem",
                  background: isOpen ? "rgba(255, 255, 255, 0.03)" : "transparent",
                  border: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      color: ep.method === "POST" ? "#00f2fe" : "#10b981",
                      background: ep.method === "POST" ? "rgba(0, 242, 254, 0.15)" : "rgba(16, 185, 129, 0.15)",
                      padding: "4px 12px",
                      borderRadius: "6px",
                      border: ep.method === "POST" ? "1px solid rgba(0, 242, 254, 0.3)" : "1px solid rgba(16, 185, 129, 0.3)",
                    }}
                  >
                    {ep.method}
                  </span>

                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      color: "#ffffff",
                    }}
                  >
                    {ep.path}
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", display: "none" }}>
                    {ep.summary}
                  </span>
                  <ChevronDown
                    size={20}
                    color="var(--text-muted)"
                    style={{
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.3s ease",
                    }}
                  />
                </div>
              </button>

              {/* Accordion Body Content */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      padding: "0 1.75rem 1.75rem",
                      borderTop: "1px solid rgba(255, 255, 255, 0.05)",
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.92rem",
                        color: "var(--text-muted)",
                        margin: "1.25rem 0",
                      }}
                    >
                      {ep.summary}
                    </p>

                    {/* Code Grids */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                        gap: "1.25rem",
                      }}
                    >
                      {/* Request Code Box */}
                      <div
                        style={{
                          background: "#05070d",
                          borderRadius: "14px",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          padding: "1rem",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginBottom: "8px",
                            fontSize: "0.75rem",
                            fontFamily: "var(--font-mono)",
                            color: "#a5b4fc",
                          }}
                        >
                          <span>REQUEST BODY (JSON)</span>
                          <button
                            onClick={() => handleCopy(ep.requestJson, ep.path + "-req")}
                            style={{
                              background: "transparent",
                              border: "none",
                              color: "var(--text-muted)",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              gap: "4px",
                            }}
                          >
                            {copiedId === ep.path + "-req" ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
                            <span>{copiedId === ep.path + "-req" ? "Copied" : "Copy"}</span>
                          </button>
                        </div>

                        <pre
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.8rem",
                            color: "#e2e8f0",
                            overflowX: "auto",
                            lineHeight: 1.5,
                          }}
                        >
                          {ep.requestJson}
                        </pre>
                      </div>

                      {/* Response Code Box */}
                      <div
                        style={{
                          background: "#05070d",
                          borderRadius: "14px",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          padding: "1rem",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginBottom: "8px",
                            fontSize: "0.75rem",
                            fontFamily: "var(--font-mono)",
                            color: "#34d399",
                          }}
                        >
                          <span>RESPONSE BODY (200 OK)</span>
                          <button
                            onClick={() => handleCopy(ep.responseJson, ep.path + "-res")}
                            style={{
                              background: "transparent",
                              border: "none",
                              color: "var(--text-muted)",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              gap: "4px",
                            }}
                          >
                            {copiedId === ep.path + "-res" ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
                            <span>{copiedId === ep.path + "-res" ? "Copied" : "Copy"}</span>
                          </button>
                        </div>

                        <pre
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.8rem",
                            color: "#34d399",
                            overflowX: "auto",
                            lineHeight: 1.5,
                          }}
                        >
                          {ep.responseJson}
                        </pre>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
};
