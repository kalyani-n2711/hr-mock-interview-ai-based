import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Sparkles,
  Globe,
  Zap,
  HardDrive,
  DollarSign,
  Gauge,
  Lock,
} from "lucide-react";

export const AIProviderSelector: React.FC = () => {
  const [selectedProvider, setSelectedProvider] = useState("openai");

  const providers = [
    {
      id: "openai",
      name: "OpenAI GPT-4o",
      type: "Cloud API",
      speed: "Fast (~1.2s)",
      pricing: "Pay per API call",
      offline: false,
      privacy: "Cloud Encrypted",
      icon: Brain,
      color: "#10b981",
      description:
        "Highest qualitative evaluation benchmark. Best at identifying subtle STAR framework nuances and recommending exact rephrasings.",
      features: [
        "Gold-standard behavioral scoring",
        "Deep context understanding",
        "Auto-fallbacks to Groq",
      ],
    },
    {
      id: "gemini",
      name: "Google Gemini 1.5 Pro",
      type: "Cloud API",
      speed: "Very Fast (~0.9s)",
      pricing: "Free Tier / API",
      offline: false,
      privacy: "Cloud Encrypted",
      icon: Sparkles,
      color: "#818cf8",
      description:
        "1M token context window allows evaluating multi-hour mock interview sessions with exhaustive cross-question consistency checks.",
      features: [
        "Ultra-long context windows",
        "Excellent question generation",
        "Native multi-modal ready",
      ],
    },
    {
      id: "anthropic",
      name: "Anthropic Claude 3.5",
      type: "Cloud API",
      speed: "Fast (~1.4s)",
      pricing: "Pay per API call",
      offline: false,
      privacy: "Enterprise Cloud",
      icon: Globe,
      color: "#fbbf24",
      description:
        "Superior human-like constructive coaching feedback. Excels at non-robotic executive speech tone analysis.",
      features: [
        "Executive coaching tone",
        "Nuanced grammar inspection",
        "High safety alignment",
      ],
    },
    {
      id: "groq",
      name: "Groq Llama-3 70B",
      type: "Cloud LPU",
      speed: "Ultra Fast (~0.2s)",
      pricing: "Free Tier Available",
      offline: false,
      privacy: "Cloud LPU Speed",
      icon: Zap,
      color: "#f43f5e",
      description:
        "Runs Llama 3 70B at 500+ tokens/second. Delivers live real-time feedback while the user is still answering.",
      features: [
        "Sub-300ms evaluation latency",
        "Instant STAR breakdown",
        "High throughput",
      ],
    },
    {
      id: "ollama",
      name: "Ollama Local Engine",
      type: "100% Local",
      speed: "Hardware Dependent",
      pricing: "100% Free Forever",
      offline: true,
      privacy: "Air-Gapped Local Disk",
      icon: HardDrive,
      color: "#c084fc",
      description:
        "Executes Llama 3, Mistral, or Qwen directly on your local GPU/CPU. Zero data transmitted over the internet.",
      features: [
        "Air-gapped privacy security",
        "No API keys required",
        "Infinite free practice",
      ],
    },
  ];

  const activeData = providers.find((p) => p.id === selectedProvider) || providers[0];

  return (
    <section
      id="providers"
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
        <span className="section-tag">FLEXIBLE INTELLIGENCE</span>
        <h2 className="section-title">
          Multi-LLM <span className="gradient-text-cyan">Provider Matrix</span>
        </h2>
        <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
          Choose your preferred AI backend or switch to 100% local offline execution at any time directly in the dashboard UI.
        </p>
      </div>

      {/* Provider Selector Cards Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1.25rem",
          marginBottom: "3rem",
        }}
      >
        {providers.map((provider) => {
          const Icon = provider.icon;
          const isSelected = selectedProvider === provider.id;
          return (
            <motion.div
              key={provider.id}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedProvider(provider.id)}
              className="glass-panel"
              style={{
                padding: "1.5rem",
                borderRadius: "20px",
                border: isSelected ? `1px solid ${provider.color}` : "1px solid rgba(255, 255, 255, 0.08)",
                background: isSelected
                  ? `linear-gradient(145deg, ${provider.color}20 0%, rgba(15, 23, 42, 0.95) 100%)`
                  : "rgba(15, 23, 42, 0.6)",
                cursor: "pointer",
                boxShadow: isSelected ? `0 10px 30px ${provider.color}25` : "none",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "1rem",
                  }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      background: `${provider.color}20`,
                      border: `1px solid ${provider.color}44`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: provider.color,
                    }}
                  >
                    <Icon size={24} />
                  </div>

                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      color: provider.offline ? "#34d399" : "#38bdf8",
                      background: provider.offline
                        ? "rgba(16, 185, 129, 0.15)"
                        : "rgba(56, 189, 248, 0.15)",
                      padding: "3px 10px",
                      borderRadius: "100px",
                      border: provider.offline ? "1px solid rgba(16, 185, 129, 0.3)" : "1px solid rgba(56, 189, 248, 0.3)",
                    }}
                  >
                    {provider.type}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: "var(--font-h)",
                    fontSize: "1.15rem",
                    fontWeight: 800,
                    color: "#ffffff",
                    marginBottom: "0.4rem",
                  }}
                >
                  {provider.name}
                </h3>
              </div>

              <div
                style={{
                  marginTop: "1.25rem",
                  paddingTop: "0.75rem",
                  borderTop: "1px solid rgba(255, 255, 255, 0.06)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontSize: "0.75rem",
                  color: isSelected ? provider.color : "var(--text-muted)",
                  fontWeight: 700,
                }}
              >
                <span>{provider.speed}</span>
                <span>{isSelected ? "SELECTED" : "CLICK TO VIEW"}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Detailed Spec Comparison Card */}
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
          background: "linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(10, 15, 30, 0.98) 100%)",
          boxShadow: `0 20px 50px -15px ${activeData.color}25`,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "2.5rem",
          alignItems: "center",
        }}
      >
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
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                background: `${activeData.color}20`,
                border: `1px solid ${activeData.color}44`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: activeData.color,
              }}
            >
              {React.createElement(activeData.icon, { size: 26 })}
            </div>
            <div>
              <h3
                style={{
                  fontFamily: "var(--font-h)",
                  fontSize: "1.75rem",
                  fontWeight: 800,
                  color: "#ffffff",
                }}
              >
                {activeData.name}
              </h3>
              <div style={{ fontSize: "0.85rem", color: activeData.color, fontWeight: 600 }}>
                {activeData.type} Engine Profile
              </div>
            </div>
          </div>

          <p
            style={{
              fontSize: "1rem",
              color: "var(--text-muted)",
              lineHeight: 1.6,
              marginBottom: "1.75rem",
            }}
          >
            {activeData.description}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {activeData.features.map((feat, idx) => (
              <div key={idx} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.9rem", color: "#ffffff" }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", background: `${activeData.color}33`, color: activeData.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 800 }}>✓</div>
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Metric Badges Column */}
        <div
          style={{
            background: "rgba(5, 7, 13, 0.7)",
            padding: "1.75rem",
            borderRadius: "20px",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1.25rem",
          }}
        >
          <div style={{ background: "rgba(255, 255, 255, 0.03)", padding: "1rem", borderRadius: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "4px" }}>
              <Gauge size={14} color="#00f2fe" />
              <span>INFERENCE SPEED</span>
            </div>
            <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "#ffffff" }}>
              {activeData.speed}
            </div>
          </div>

          <div style={{ background: "rgba(255, 255, 255, 0.03)", padding: "1rem", borderRadius: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "4px" }}>
              <DollarSign size={14} color="#34d399" />
              <span>COST MODEL</span>
            </div>
            <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "#ffffff" }}>
              {activeData.pricing}
            </div>
          </div>

          <div style={{ background: "rgba(255, 255, 255, 0.03)", padding: "1rem", borderRadius: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "4px" }}>
              <HardDrive size={14} color="#c084fc" />
              <span>OFFLINE SUPPORT</span>
            </div>
            <div style={{ fontSize: "1.1rem", fontWeight: 800, color: activeData.offline ? "#34d399" : "#f87171" }}>
              {activeData.offline ? "Yes (100% Offline)" : "Requires Internet"}
            </div>
          </div>

          <div style={{ background: "rgba(255, 255, 255, 0.03)", padding: "1rem", borderRadius: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "4px" }}>
              <Lock size={14} color="#fbbf24" />
              <span>PRIVACY RATING</span>
            </div>
            <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "#ffffff" }}>
              {activeData.privacy}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
