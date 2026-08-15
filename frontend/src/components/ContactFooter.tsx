import React, { useState } from "react";
import {
  Mail,
  MapPin,
  Send,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  Globe,
  Share2,
  MessageSquare,
  Terminal,
} from "lucide-react";

export const ContactFooter: React.FC<{ onSelectTab: (t: string) => void }> = ({
  onSelectTab,
}) => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setEmail("");
      setMessage("");
    }, 4000);
  };

  return (
    <footer
      id="about"
      style={{
        position: "relative",
        zIndex: 1,
        background: "rgba(5, 7, 13, 0.95)",
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        paddingTop: "5rem",
      }}
    >
      <div style={{ maxWidth: "1380px", margin: "0 auto", padding: "0 1.5rem" }}>
        {/* Contact Form & Map Section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "3rem",
            marginBottom: "5rem",
          }}
        >
          {/* Contact Form Card */}
          <div
            className="glass-panel"
            style={{
              padding: "2.5rem",
              borderRadius: "24px",
              border: "1px solid rgba(99, 102, 241, 0.25)",
            }}
          >
            <span className="section-tag">GET IN TOUCH</span>
            <h3
              style={{
                fontFamily: "var(--font-h)",
                fontSize: "1.8rem",
                fontWeight: 800,
                color: "#ffffff",
                marginBottom: "0.75rem",
              }}
            >
              Contact Engineering Team
            </h3>
            <p
              style={{
                fontSize: "0.9rem",
                color: "var(--text-muted)",
                marginBottom: "1.75rem",
              }}
            >
              Have custom enterprise inquiries, feature requests, or deployment questions? Send us a message below.
            </p>

            {formSubmitted ? (
              <div
                style={{
                  background: "rgba(16, 185, 129, 0.15)",
                  border: "1px solid rgba(16, 185, 129, 0.3)",
                  color: "#34d399",
                  padding: "1.5rem",
                  borderRadius: "14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                }}
              >
                <CheckCircle2 size={24} />
                <span>Message submitted successfully. Our engineering team will respond within 24 hours.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--text-muted)", marginBottom: "6px" }}>
                    YOUR EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="candidate@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      borderRadius: "12px",
                      background: "rgba(255, 255, 255, 0.04)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      color: "#ffffff",
                      fontFamily: "var(--font-b)",
                      fontSize: "0.95rem",
                      outline: "none",
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "var(--text-muted)", marginBottom: "6px" }}>
                    MESSAGE DETAILS
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your inquiry or platform feedback..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "12px 16px",
                      borderRadius: "12px",
                      background: "rgba(255, 255, 255, 0.04)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      color: "#ffffff",
                      fontFamily: "var(--font-b)",
                      fontSize: "0.95rem",
                      outline: "none",
                      resize: "none",
                    }}
                  />
                </div>

                <button type="submit" className="btn-futuristic" style={{ padding: "12px 24px" }}>
                  <Send size={16} />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}
          </div>

          {/* Map Preview & Newsletter */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1.5rem" }}>
            {/* Map Placeholder Graphic Card */}
            <div
              className="glass-panel"
              style={{
                padding: "2rem",
                borderRadius: "24px",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                position: "relative",
                overflow: "hidden",
                height: "220px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "radial-gradient(circle at 50% 50%, rgba(0, 242, 254, 0.15) 0%, transparent 70%)",
                }}
              />
              <MapPin size={36} color="#00f2fe" style={{ marginBottom: "10px", zIndex: 1 }} />
              <div style={{ fontFamily: "var(--font-h)", fontSize: "1.2rem", fontWeight: 800, color: "#ffffff", zIndex: 1 }}>
                Open-Source Global Engineering Network
              </div>
              <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", zIndex: 1 }}>
                Deployed locally across Linux, Windows, & macOS workstations
              </div>
            </div>

            {/* Newsletter Box */}
            <div
              className="glass-panel"
              style={{
                padding: "2rem",
                borderRadius: "24px",
                border: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                <Mail size={20} color="#a855f7" />
                <h4 style={{ fontFamily: "var(--font-h)", fontSize: "1.1rem", fontWeight: 800, color: "#ffffff" }}>
                  MockMate AI Newsletter
                </h4>
              </div>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "1rem" }}>
                Subscribe for new question bank updates, MediaPipe vision model releases, and recruiter benchmark reports.
              </p>

              <div style={{ display: "flex", gap: "8px" }}>
                <input
                  type="email"
                  placeholder="Enter email..."
                  style={{
                    flex: 1,
                    padding: "10px 14px",
                    borderRadius: "10px",
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    color: "#ffffff",
                    fontSize: "0.85rem",
                  }}
                />
                <button className="btn-futuristic" style={{ padding: "10px 18px", fontSize: "0.85rem" }}>
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Multi-Column Footer Links */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "2.5rem",
            paddingBottom: "4rem",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          }}
        >
          {/* Brand Col */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1rem" }}>
              <div style={{ width: 32, height: 32, borderRadius: "8px", background: "linear-gradient(135deg, #6366f1, #a855f7)", display: "flex", alignItems: "center", justifyContent: "center", color: "#ffffff" }}>
                <Cpu size={18} />
              </div>
              <span style={{ fontFamily: "var(--font-h)", fontSize: "1.2rem", fontWeight: 800, color: "#ffffff" }}>
                MockMate AI
              </span>
            </div>
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: 1.5, marginBottom: "1.25rem" }}>
              Production-grade multi-modal AI interview coach. Offline neural voice synthesis, 3D computer vision, and STAR framework LLM evaluations.
            </p>
            <div style={{ display: "flex", gap: "12px", color: "var(--text-muted)" }}>
              <Globe size={18} style={{ cursor: "pointer" }} />
              <Share2 size={18} style={{ cursor: "pointer" }} />
              <MessageSquare size={18} style={{ cursor: "pointer" }} />
              <Terminal size={18} style={{ cursor: "pointer" }} />
            </div>
          </div>

          {/* Resources Col */}
          <div>
            <h5 style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "1rem" }}>
              PLATFORM PAGES
            </h5>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.88rem", color: "var(--text-muted)" }}>
              <li style={{ cursor: "pointer" }} onClick={() => onSelectTab("home")}>Home</li>
              <li style={{ cursor: "pointer" }} onClick={() => onSelectTab("features")}>Features</li>
              <li style={{ cursor: "pointer" }} onClick={() => onSelectTab("workflow")}>How It Works</li>
              <li style={{ cursor: "pointer" }} onClick={() => onSelectTab("architecture")}>Architecture</li>
            </ul>
          </div>

          {/* Technology Col */}
          <div>
            <h5 style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "1rem" }}>
              ENGINEERING
            </h5>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.88rem", color: "var(--text-muted)" }}>
              <li style={{ cursor: "pointer" }} onClick={() => onSelectTab("tech")}>Technology Stack</li>
              <li style={{ cursor: "pointer" }} onClick={() => onSelectTab("providers")}>AI Providers</li>
              <li style={{ cursor: "pointer" }} onClick={() => onSelectTab("docs")}>API Documentation</li>
              <li style={{ cursor: "pointer" }} onClick={() => onSelectTab("faq")}>FAQ</li>
            </ul>
          </div>

          {/* Legal & System Col */}
          <div>
            <h5 style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "1rem" }}>
              SECURITY & LEGAL
            </h5>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.88rem", color: "var(--text-muted)" }}>
              <li>Offline Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Docker Deployment</li>
              <li>Local Security Compliance</li>
            </ul>
          </div>
        </div>

        {/* Copyright Bar */}
        <div
          style={{
            padding: "2rem 0",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "0.8rem",
            color: "var(--text-dim)",
          }}
        >
          <div>Copyright © 2026 MockMate AI – Unified Interview Analyzer. All rights reserved.</div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#34d399" }}>
            <ShieldCheck size={14} />
            <span>100% Offline Privacy Preserving Architecture</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
