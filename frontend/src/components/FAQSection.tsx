import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown } from "lucide-react";

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How does MockMate AI ensure 100% camera and video privacy?",
      a: "Video frames recorded from your webcam are processed directly in browser memory using HTML5 Canvas and MediaPipe 3D face mesh. No video files or raw frames are ever transmitted over the network or saved to external servers.",
    },
    {
      q: "Can I run MockMate AI completely offline without internet?",
      a: "Yes. In local mode, MockMate AI uses Kokoro ONNX for local voice synthesis, OpenAI Whisper for local speech-to-text, MediaPipe for vision tracking, and Ollama for local LLM evaluation. You can practice without active Wi-Fi or cellular connections.",
    },
    {
      q: "What LLM providers are supported and how do I configure API keys?",
      a: "MockMate AI supports OpenAI (GPT-4o), Google Gemini 1.5 Pro, Anthropic Claude 3.5, Groq (Llama 3 70B), and local Ollama. API keys can be entered directly in the UI panel or defined in your root `.env` configuration file.",
    },
    {
      q: "Where are my past interview reports and session histories stored?",
      a: "All evaluated mock interview reports are saved locally on your machine in the `data/sessions/` directory as structured JSON files. You can review, reopen, or delete any past report at any time from the History page.",
    },
    {
      q: "How do I upload custom interview question lists?",
      a: "You can type questions manually or click 'Upload .txt' in the Mock Interview setup tab to import plain text files containing one question per line. You can also generate targeted questions via AI for any specific role.",
    },
    {
      q: "How are Kokoro TTS neural voice models downloaded and verified?",
      a: "Models are automatically downloaded on first startup by `start.ps1` or `start.sh`. Alternatively, running `python download_models.py` will fetch `kokoro-v1.0.onnx` and `voices-v1.0.bin` into your local `models/` directory.",
    },
    {
      q: "Is MockMate AI Docker ready for production deployment?",
      a: "Yes. The root repository includes a production Dockerfile and Docker compose file pre-configured with Python 3.10, ONNX runtime, FFmpeg, and React frontend build scripts.",
    },
  ];

  return (
    <section
      id="faq"
      style={{
        padding: "5rem 1.5rem",
        maxWidth: "1100px",
        margin: "0 auto",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
        <span className="section-tag">FREQUENTLY ASKED QUESTIONS</span>
        <h2 className="section-title">
          Got <span className="gradient-text-cyan">Questions?</span>
        </h2>
        <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
          Everything you need to know about privacy, model execution, offline speech processing, and setup.
        </p>
      </div>

      {/* Accordion List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="glass-panel"
              style={{
                borderRadius: "18px",
                border: isOpen ? "1px solid rgba(99, 102, 241, 0.4)" : "1px solid rgba(255, 255, 255, 0.08)",
                overflow: "hidden",
              }}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                style={{
                  width: "100%",
                  padding: "1.25rem 1.5rem",
                  background: isOpen ? "rgba(255, 255, 255, 0.03)" : "transparent",
                  border: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  textAlign: "left",
                  gap: "1rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <HelpCircle size={20} color={isOpen ? "#00f2fe" : "var(--text-muted)"} />
                  <span
                    style={{
                      fontFamily: "var(--font-h)",
                      fontSize: "1.05rem",
                      fontWeight: 700,
                      color: isOpen ? "#ffffff" : "var(--text-main)",
                    }}
                  >
                    {faq.q}
                  </span>
                </div>

                <ChevronDown
                  size={18}
                  color="var(--text-muted)"
                  style={{
                    transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.3s ease",
                    flexShrink: 0,
                  }}
                />
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      padding: "0 1.5rem 1.5rem 3rem",
                      borderTop: "1px solid rgba(255, 255, 255, 0.05)",
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.95rem",
                        color: "var(--text-muted)",
                        lineHeight: 1.6,
                        marginTop: "1rem",
                      }}
                    >
                      {faq.a}
                    </p>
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
