import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, Zap, HardDrive, Building } from "lucide-react";

export const PricingSection: React.FC<{ onSelectPlan: () => void }> = ({
  onSelectPlan,
}) => {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("yearly");

  const plans = [
    {
      name: "Free Community",
      subtitle: "For individuals practicing basic mock interviews offline",
      priceMonthly: "$0",
      priceYearly: "$0",
      badge: "Open Source",
      icon: HardDrive,
      color: "#38bdf8",
      popular: false,
      features: [
        "100% Offline Local Execution",
        "Kokoro ONNX Neural Voice Reading",
        "Whisper Local STT Transcription",
        "MediaPipe 3D Posture & Eye Tracking",
        "Rules-Based Evaluator Fallback",
        "Local Disk Session Persistence",
      ],
      buttonText: "Start Free Practice",
    },
    {
      name: "Student Candidate",
      subtitle: "For fresh graduates and students entering hiring rounds",
      priceMonthly: "$12",
      priceYearly: "$9",
      badge: "Most Popular",
      icon: Sparkles,
      color: "#6366f1",
      popular: true,
      features: [
        "Everything in Free Community",
        "Multi-LLM Integration (OpenAI & Gemini)",
        "Behavioral STAR Analysis Matrix",
        "25 HR & Tech Question Bank Packs",
        "PDF & JSON Exportable Reports",
        "Filler Word & Pace Fluctuation Alert",
      ],
      buttonText: "Get Student Access",
    },
    {
      name: "Professional Pro",
      subtitle: "For senior engineers & career switchers aiming for top tech",
      priceMonthly: "$29",
      priceYearly: "$24",
      badge: "Power Candidate",
      icon: Zap,
      color: "#a855f7",
      popular: false,
      features: [
        "Everything in Student Candidate",
        "Ultra-Fast Groq LPU & Claude 3.5 Models",
        "Custom LLM System Prompt Tuning",
        "Unlimited Custom Question File Uploads",
        "Historical Comparison Analytics",
        "Priority Support & Discord Community",
      ],
      buttonText: "Get Pro Access",
    },
    {
      name: "Enterprise Team",
      subtitle: "For universities, bootcamps, and hiring recruitment labs",
      priceMonthly: "$99",
      priceYearly: "$79",
      badge: "Institutional",
      icon: Building,
      color: "#10b981",
      popular: false,
      features: [
        "Everything in Professional Pro",
        "Docker Container Local Deployment",
        "Multi-User Candidate Organization",
        "Custom Domain & White-Label Dashboard",
        "SAML SSO & Air-Gapped Encryption",
        "Dedicated Customer Success Engineer",
      ],
      buttonText: "Contact Sales",
    },
  ];

  return (
    <section
      id="pricing"
      style={{
        padding: "5rem 1.5rem",
        maxWidth: "1380px",
        margin: "0 auto",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <span className="section-tag">TRANSPARENT PLANS</span>
        <h2 className="section-title">
          Flexible <span className="gradient-text-aurora">Pricing Tiers</span>
        </h2>
        <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
          Free forever for local offline usage. Upgrade anytime for cloud multi-LLM power, enterprise containerization, and deep analytics.
        </p>

        {/* Toggle */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(255, 255, 255, 0.04)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            padding: "4px",
            borderRadius: "100px",
            marginTop: "2rem",
          }}
        >
          <button
            onClick={() => setBillingPeriod("monthly")}
            style={{
              background: billingPeriod === "monthly" ? "rgba(99, 102, 241, 0.3)" : "transparent",
              border: "none",
              color: billingPeriod === "monthly" ? "#ffffff" : "var(--text-muted)",
              padding: "8px 20px",
              borderRadius: "100px",
              fontSize: "0.85rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Monthly Billing
          </button>

          <button
            onClick={() => setBillingPeriod("yearly")}
            style={{
              background: billingPeriod === "yearly" ? "rgba(99, 102, 241, 0.3)" : "transparent",
              border: "none",
              color: billingPeriod === "yearly" ? "#ffffff" : "var(--text-muted)",
              padding: "8px 20px",
              borderRadius: "100px",
              fontSize: "0.85rem",
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <span>Annual Billing</span>
            <span
              style={{
                fontSize: "0.68rem",
                color: "#34d399",
                background: "rgba(16, 185, 129, 0.2)",
                padding: "2px 8px",
                borderRadius: "100px",
              }}
            >
              SAVE 20%
            </span>
          </button>
        </div>
      </div>

      {/* Grid of 4 Pricing Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
          gap: "1.5rem",
          alignItems: "stretch",
        }}
      >
        {plans.map((plan, idx) => {
          const Icon = plan.icon;
          return (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              className="glass-panel"
              style={{
                padding: "2rem 1.75rem",
                borderRadius: "24px",
                border: plan.popular ? "1px solid rgba(99, 102, 241, 0.5)" : "1px solid rgba(255, 255, 255, 0.08)",
                background: plan.popular
                  ? "linear-gradient(145deg, rgba(99, 102, 241, 0.15) 0%, rgba(15, 23, 42, 0.95) 100%)"
                  : "rgba(15, 23, 42, 0.65)",
                boxShadow: plan.popular ? "0 20px 50px -10px rgba(99, 102, 241, 0.3)" : "none",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                position: "relative",
              }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div
                  style={{
                    position: "absolute",
                    top: "-14px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "linear-gradient(135deg, #6366f1, #a855f7)",
                    color: "#ffffff",
                    fontSize: "0.72rem",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    padding: "4px 16px",
                    borderRadius: "100px",
                    boxShadow: "0 0 15px rgba(99, 102, 241, 0.5)",
                  }}
                >
                  MOST POPULAR
                </div>
              )}

              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1rem" }}>
                  <div
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "12px",
                      background: `${plan.color}20`,
                      border: `1px solid ${plan.color}44`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: plan.color,
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontFamily: "var(--font-h)", fontSize: "1.25rem", fontWeight: 800, color: "#ffffff" }}>
                      {plan.name}
                    </h3>
                    <div style={{ fontSize: "0.75rem", color: plan.color, fontWeight: 600 }}>
                      {plan.badge}
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "1.5rem", lineHeight: 1.5 }}>
                  {plan.subtitle}
                </p>

                {/* Price Display */}
                <div style={{ marginBottom: "1.75rem" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-h)",
                      fontSize: "2.8rem",
                      fontWeight: 900,
                      color: "#ffffff",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    {billingPeriod === "yearly" ? plan.priceYearly : plan.priceMonthly}
                  </span>
                  <span style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>
                    / month
                  </span>
                </div>

                {/* Features List */}
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "2rem" }}>
                  {plan.features.map((feat, fidx) => (
                    <div key={fidx} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "0.85rem", color: "var(--text-main)" }}>
                      <Check size={16} color={plan.color} style={{ flexShrink: 0, marginTop: "2px" }} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={onSelectPlan}
                className={plan.popular ? "btn-futuristic" : "btn-secondary-futuristic"}
                style={{ width: "100%", padding: "12px 20px" }}
              >
                <span>{plan.buttonText}</span>
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
