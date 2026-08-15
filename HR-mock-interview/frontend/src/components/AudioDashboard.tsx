import React, { useState } from "react";
import { AudioReport } from "../types";

interface Props { report: AudioReport; onReset: () => void; }

type Tab = "overview" | "speech" | "answer" | "coaching";

function ScoreRing({ score, max = 100 }: { score: number; max?: number }) {
  const pct = score / max;
  const r = 44, circ = 2 * Math.PI * r;
  const color = pct >= 0.76 ? "#10b981" : pct >= 0.61 ? "#f59e0b" : "#ef4444";
  return (
    <div className="score-ring-wrap">
      <svg width="110" height="110" viewBox="0 0 110 110">
        <circle cx="55" cy="55" r={r} fill="none" stroke="#e2e8f0" strokeWidth="8" />
        <circle cx="55" cy="55" r={r} fill="none" stroke={color} strokeWidth="8"
          strokeDasharray={circ} strokeDashoffset={circ * (1 - pct)}
          strokeLinecap="round" transform="rotate(-90 55 55)"
          style={{ transition: "stroke-dashoffset 0.8s ease" }} />
        <text x="55" y="60" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0f172a">{score}</text>
      </svg>
    </div>
  );
}

function Bar({ label, value, max = 10 }: { label: string; value: number; max?: number }) {
  const pct = (value / max) * 100;
  const color = pct >= 76 ? "#10b981" : pct >= 61 ? "#f59e0b" : "#ef4444";
  return (
    <div className="breakdown-item">
      <div className="breakdown-labels">
        <span>{label}</span>
        <strong>{value}/{max}</strong>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

export default function AudioDashboard({ report, onReset }: Props) {
  const [tab, setTab] = useState<Tab>("overview");
  const { scores, metrics, transcript, question, strengths, suggestions,
          recommendations, next_practice_steps, star_analysis, unclear_words, filler_counts } = report;

  const tabs: { id: Tab; label: string }[] = [
    { id: "overview", label: "📊 Overview" },
    { id: "speech",   label: "🎙 Speech" },
    { id: "answer",   label: "💬 Answer Quality" },
    { id: "coaching", label: "🎯 Coaching" },
  ];

  return (
    <div className="dashboard-wrap">
      <div className="dash-topbar">
        <div>
          <h2 className="dash-title">Audio Analysis Report</h2>
          <p className="dash-sub">"{question}"</p>
        </div>
        <button className="btn-outline" onClick={onReset}>← New Analysis</button>
      </div>

      {/* Score overview */}
      <div className="score-overview-grid glass-card">
        <div className="main-score-col">
          <p className="score-label-sm">OVERALL SCORE</p>
          <ScoreRing score={scores.overall_score} />
          <span className="readiness-badge">{scores.interview_readiness}</span>
          <p className="readiness-desc">{report.level_info.meaning}</p>
        </div>
        <div className="breakdown-col">
          <p className="score-label-sm">SCORE BREAKDOWN</p>
          <Bar label="Answer Quality"             value={scores.answer_quality}             max={40} />
          <Bar label="Speech Delivery"            value={scores.speech_delivery}            max={30} />
          <Bar label="Language Quality"           value={scores.language_quality}           max={20} />
          <Bar label="Communication Effectiveness" value={scores.communication_effectiveness} max={10} />
        </div>
      </div>

      {/* Tabs */}
      <div className="tab-headers">
        {tabs.map(t => (
          <button key={t.id} className={`tab-btn ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="tab-body glass-card">
        {/* ── Overview ── */}
        {tab === "overview" && (
          <div>
            <div className="metrics-grid">
              {[
                { icon: "⚡", label: "WPM", value: metrics.wpm, unit: "words/min", status: metrics.wpm >= 120 && metrics.wpm <= 150 ? "ideal" : metrics.wpm < 100 || metrics.wpm > 170 ? "danger" : "warning" },
                { icon: "⏸", label: "Pauses", value: metrics.pauses_count, unit: "total", status: metrics.long_pauses > 2 ? "danger" : "ideal" },
                { icon: "🔤", label: "Fillers", value: metrics.fillers_count, unit: "words", status: metrics.filler_percentage > 5 ? "danger" : metrics.filler_percentage > 2 ? "warning" : "ideal" },
                { icon: "🔊", label: "Clarity", value: `${metrics.clarity_percentage}%`, unit: "", status: metrics.clarity_percentage >= 85 ? "ideal" : metrics.clarity_percentage >= 70 ? "warning" : "danger" },
                { icon: "🎵", label: "Pitch", value: metrics.voice_pitch, unit: "", status: metrics.voice_pitch === "Medium" ? "ideal" : "warning" },
                { icon: "💪", label: "Voice Conf.", value: `${metrics.voice_confidence}%`, unit: "", status: metrics.voice_confidence >= 75 ? "ideal" : "warning" },
              ].map(m => (
                <div key={m.label} className="metric-card">
                  <div className="metric-icon-box">{m.icon}</div>
                  <div>
                    <p className="metric-label">{m.label}</p>
                    <p className="metric-value">{m.value} <span className="metric-unit">{m.unit}</span></p>
                    <p className={`metric-status ${m.status}`}>{m.status === "ideal" ? "Ideal" : m.status === "warning" ? "Moderate" : "Needs Work"}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="transcript-box">
              <p className="section-label">TRANSCRIPT</p>
              <div className="transcript-text">
                {transcript || <em>No speech detected.</em>}
              </div>
              {unclear_words.length > 0 && (
                <div style={{ marginTop: 12 }}>
                  <p className="section-label">UNCLEAR WORDS</p>
                  <div className="chip-row">
                    {unclear_words.map(w => (
                      <span key={w.word} className="chip chip-warn">{w.word} <em>{w.confidence}%</em></span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── Speech ── */}
        {tab === "speech" && (
          <div>
            <table className="report-table">
              <thead><tr><th>Parameter</th><th>Value</th><th>Ideal</th></tr></thead>
              <tbody>
                {[
                  ["Speaking Speed", `${metrics.wpm} WPM`, "120–150"],
                  ["Total Words", metrics.word_count, "—"],
                  ["Duration", `${metrics.duration_sec}s`, "—"],
                  ["Long Pauses", metrics.long_pauses, "< 2"],
                  ["Avg Pause", `${metrics.average_pause_sec}s`, "—"],
                  ["Total Pause Time", `${metrics.total_pause_time}s`, "—"],
                  ["Filler Count", metrics.fillers_count, "< 3"],
                  ["Most Used Filler", metrics.most_frequent_filler, "None"],
                  ["Clarity", `${metrics.clarity_percentage}%`, "> 85%"],
                  ["Volume", metrics.voice_volume, "Medium"],
                  ["Pitch Variation", metrics.voice_pitch, "Medium"],
                  ["Voice Confidence", `${metrics.voice_confidence}%`, "> 75%"],
                ].map(([p, v, i]) => (
                  <tr key={String(p)}><td>{p}</td><td><strong>{v}</strong></td><td className="muted">{i}</td></tr>
                ))}
              </tbody>
            </table>
            <div style={{ marginTop: 20 }}>
              <p className="section-label">FILLER WORD BREAKDOWN</p>
              <div className="chip-row">
                {Object.entries(filler_counts).filter(([, v]) => v > 0).map(([w, c]) => (
                  <span key={w} className="chip chip-neutral">"{w}" × {c}</span>
                ))}
                {Object.values(filler_counts).every(v => v === 0) && <span className="chip chip-good">No fillers detected 🎉</span>}
              </div>
            </div>
          </div>
        )}

        {/* ── Answer Quality ── */}
        {tab === "answer" && (
          <div>
            <div className="answer-grid">
              {[
                ["Relevance", scores.relevance], ["Structure", scores.structure],
                ["Clarity", scores.clarity], ["Confidence", scores.confidence],
                ["Professionalism", scores.professionalism], ["Examples", scores.examples],
                ["Conciseness", scores.conciseness], ["Grammar", scores.grammar],
                ["Vocabulary", scores.vocabulary],
              ].map(([l, v]) => <Bar key={String(l)} label={String(l)} value={Number(v)} />)}
            </div>
            {star_analysis.is_behavioral && (
              <div className="star-card">
                <p className="section-label">STAR FRAMEWORK CHECK</p>
                {(["situation", "task", "action", "result"] as const).map(k => (
                  <div key={k} className={`star-row ${star_analysis[k] ? "pass" : "fail"}`}>
                    <div className="star-dot">{star_analysis[k] ? "✓" : "✗"}</div>
                    <div>
                      <strong>{k.toUpperCase()}</strong>
                      <p>{star_analysis[`${k}_feedback` as keyof typeof star_analysis] as string}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Coaching ── */}
        {tab === "coaching" && (
          <div className="coaching-layout">
            <div>
              <p className="section-label">STRENGTHS</p>
              <ul className="styled-list strengths">
                {strengths.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
              <p className="section-label" style={{ marginTop: 20 }}>IMPROVEMENTS</p>
              <ul className="styled-list improvements">
                {suggestions.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
            <div>
              <p className="section-label">RECOMMENDATIONS</p>
              <ul className="styled-list">
                {recommendations.map((r, i) => <li key={i} style={{ borderLeft: "4px solid #4f46e5" }}>{r}</li>)}
              </ul>
              <p className="section-label" style={{ marginTop: 20 }}>NEXT PRACTICE STEPS</p>
              <ul className="styled-list">
                {next_practice_steps.map((n, i) => <li key={i} style={{ borderLeft: "4px solid #7c3aed" }}>{n}</li>)}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
