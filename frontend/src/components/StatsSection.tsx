import React from "react";
import { motion } from "framer-motion";
import { HelpCircle, Target, Cpu, Lock, Video, Mic } from "lucide-react";

export const StatsSection: React.FC = () => {
  const stats = [
    {
      value: "100+",
      label: "Interview Questions",
      subtext: "Categorized by HR & Tech Domain",
      icon: HelpCircle,
      color: "#00f2fe",
    },
    {
      value: "95%",
      label: "Evaluation Accuracy",
      subtext: "Validated against HR recruiter benchmarks",
      icon: Target,
      color: "#818cf8",
    },
    {
      value: "5",
      label: "Supported AI Providers",
      subtext: "OpenAI, Gemini, Groq, Anthropic, Ollama",
      icon: Cpu,
      color: "#c084fc",
    },
    {
      value: "100%",
      label: "Local Privacy",
      subtext: "Zero cloud data leaks, offline TTS & Whisper",
      icon: Lock,
      color: "#34d399",
    },
    {
      value: "40%",
      label: "Video Weight",
      subtext: "Posture, gesture & eye contact tracking",
      icon: Video,
      color: "#f472b6",
    },
    {
      value: "60%",
      label: "Audio Weight",
      subtext: "Clarity, pacing, filler words & STAR logic",
      icon: Mic,
      color: "#fb923c",
    },
  ];

  return (
    <section
      style={{
        padding: "4rem 1.5rem",
        maxWidth: "1380px",
        margin: "0 auto",
        position: "relative",
        zIndex: 1,
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
          gap: "1.25rem",
        }}
      >
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-panel glass-panel-hover"
              style={{
                padding: "1.5rem 1.25rem",
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                border: "1px solid rgba(255, 255, 255, 0.06)",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  background: `${stat.color}15`,
                  border: `1px solid ${stat.color}33`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: stat.color,
                  marginBottom: "1rem",
                }}
              >
                <Icon size={22} />
              </div>

              <div
                style={{
                  fontFamily: "var(--font-h)",
                  fontSize: "2.4rem",
                  fontWeight: 900,
                  color: "#ffffff",
                  lineHeight: 1,
                  marginBottom: "0.4rem",
                }}
              >
                {stat.value}
              </div>

              <div
                style={{
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  color: "var(--text-main)",
                  marginBottom: "0.25rem",
                }}
              >
                {stat.label}
              </div>

              <div
                style={{
                  fontSize: "0.75rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.4,
                }}
              >
                {stat.subtext}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
