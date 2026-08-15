import React, { useState } from "react";
import { QuestionAnswer, SessionSummary } from "../types";
import { FullPDFReportModal } from "./FullPDFReportModal";
import { Download } from "lucide-react";

interface Props {
  summary: SessionSummary;
  answers: Record<number, QuestionAnswer>;
  questions: string[];
  onRestart: () => void;
}

type Tab = "summary" | "questions";

const scoreColor = (s: number) =>
  s >= 75 ? "var(--success)" : s >= 50 ? "var(--warning)" : "var(--danger)";

const ScoreRing = ({ score, size = 120 }: { score: number; size?: number }) => {
  const r = (size - 16) / 2;
  const circ = 2 * Math.PI * r;
  const fill = (score / 100) * circ;
  const color = scoreColor(score);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#e2e8f0" strokeWidth="8"/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="8"
        strokeDasharray={`${fill} ${circ}`} strokeLinecap="round"
        transform={`rotate(-90 ${size/2} ${size/2})`}/>
      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central"
        style={{ fontSize: size * 0.22, fontWeight: 700, fill: "var(--text)", fontFamily: "Outfit, sans-serif" }}>
        {score}
      </text>
    </svg>
  );
};

const Bar = ({ label, value, max = 100 }: { label: string; value: number; max?: number }) => {
  const pct = Math.round((value / max) * 100);
  const color = scoreColor(pct);
  return (
    <div className="breakdown-item">
      <div className="breakdown-labels">
        <span>{label}</span>
        <strong>{value}{max !== 100 ? `/${max}` : ""}</strong>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
};

function QuestionDetail({ ans, index }: { ans: QuestionAnswer; index: number }) {
  const [tab, setTab] = useState<"video" | "audio">("audio");
  const audio = ans.audio;
  const video = ans.video;

  return (
    <div className="glass-card q-detail-card">
      <div className="q-detail-header">
        <div className="q-number">Q{index + 1}</div>
        <div style={{ flex: 1 }}>
          <p className="q-detail-text">{ans.question}</p>
          <div className="q-detail-scores">
            <span style={{ color: scoreColor(ans.combined_score) }}>
              Combined: <strong>{ans.combined_score}/100</strong>
            </span>
            <span style={{ color: scoreColor(ans.video_score) }}>
              Video: <strong>{ans.video_score}</strong>
            </span>
            <span style={{ color: scoreColor(ans.audio_score) }}>
              Audio: <strong>{ans.audio_score}</strong>
            </span>
          </div>
        </div>
      </div>

      <div className="tab-headers" style={{ marginBottom: 0 }}>
        <button className={`tab-btn ${tab === "audio" ? "active" : ""}`} onClick={() => setTab("audio")}>
          Speech & Content
        </button>
        <button className={`tab-btn ${tab === "video" ? "active" : ""}`} onClick={() => setTab("video")}>
          Body Language
        </button>
      </div>

      <div className="tab-body glass-card" style={{ borderRadius: "0 0 12px 12px", marginBottom: 0 }}>
        {tab === "audio" && audio && !("error" in audio) && (
          <div>
            {/* Transcript */}
            {audio.transcript && (
              <div style={{ marginBottom: 16 }}>
                <p className="section-label">Candidate Given Spoken Transcript</p>
                <div className="transcript-box">
                  <p className="transcript-text">{audio.transcript}</p>
                </div>
              </div>
            )}

            {/* Score bars */}
            <div className="breakdown-col" style={{ marginBottom: 16 }}>
              <Bar label="Answer Quality" value={audio.scores?.answer_quality ?? 0} max={40} />
              <Bar label="Speech Delivery" value={audio.scores?.speech_delivery ?? 0} max={30} />
              <Bar label="Language Quality" value={audio.scores?.language_quality ?? 0} max={20} />
              <Bar label="Communication" value={audio.scores?.communication_effectiveness ?? 0} max={10} />
            </div>

            {/* Key metrics */}
            <div className="metrics-grid" style={{ marginBottom: 16 }}>
              {[
                { label: "WPM", value: audio.metrics?.wpm ?? "—" },
                { label: "Pauses", value: audio.metrics?.pauses_count ?? "—" },
                { label: "Fillers", value: audio.metrics?.fillers_count ?? "—" },
                { label: "Clarity", value: `${audio.metrics?.clarity_percentage ?? "—"}%` },
              ].map(m => (
                <div key={m.label} className="metric-card">
                  <div>
                    <div className="metric-label">{m.label}</div>
                    <div className="metric-value">{m.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Strengths + suggestions */}
            {audio.strengths?.length > 0 && (
              <div style={{ marginBottom: 12 }}>
                <p className="section-label">Identified Strengths</p>
                <ul className="styled-list strengths">
                  {audio.strengths.slice(0, 3).map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
            )}
            {audio.suggestions?.length > 0 && (
              <div>
                <p className="section-label">Actionable Suggestions & Warning Signs</p>
                <ul className="styled-list improvements">
                  {audio.suggestions.slice(0, 3).map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
            )}
          </div>
        )}

        {tab === "video" && video && (
          <div>
            <div className="breakdown-col" style={{ marginBottom: 16 }}>
              {Object.entries(video.scores ?? {})
                .filter(([k]) => k !== "overall")
                .map(([k, v]) => (
                  <Bar key={k} label={k.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase())} value={v as number} />
                ))}
            </div>
            {video.recommendations?.length > 0 && (
              <div>
                <p className="section-label">Body Language Recommendations</p>
                <ul className="styled-list improvements">
                  {video.recommendations.map((r, i) => <li key={i}>{r}</li>)}
                </ul>
              </div>
            )}
          </div>
        )}

        {tab === "audio" && audio && "error" in audio && (
          <p style={{ color: "var(--text-3)", fontSize: 13 }}>Audio analysis unavailable: {(audio as any).error}</p>
        )}
      </div>
    </div>
  );
}

export default function CombinedReport({ summary, answers, questions, onRestart }: Props) {
  const [tab, setTab] = useState<Tab>("summary");
  const [showPDFModal, setShowPDFModal] = useState<boolean>(false);

  const readiness = (s: number) =>
    s >= 85 ? "Excellent" : s >= 70 ? "Strong" : s >= 55 ? "Good" : s >= 40 ? "Developing" : "Needs Practice";

  return (
    <div className="dashboard-wrap">
      {/* Top action bar */}
      <div className="dash-topbar" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h2 className="dash-title">Interview Assessment Complete</h2>
          <p className="dash-sub">{summary.questions_done} questions answered</p>
        </div>

        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <button
            onClick={() => setShowPDFModal(true)}
            className="btn-futuristic"
            style={{ padding: "10px 22px", fontSize: "0.88rem" }}
          >
            <Download size={16} />
            <span>Download Full PDF Report</span>
          </button>

          <button className="btn-outline" onClick={onRestart}>↩ New Interview</button>
        </div>
      </div>

      <div className="tab-headers">
        <button className={`tab-btn ${tab === "summary" ? "active" : ""}`} onClick={() => setTab("summary")}>
          Session Summary
        </button>
        <button className={`tab-btn ${tab === "questions" ? "active" : ""}`} onClick={() => setTab("questions")}>
          Per-Question Breakdown ({summary.questions_done})
        </button>
      </div>

      <div className="tab-body glass-card">
        {tab === "summary" && (
          <div>
            {/* Overall scores */}
            <div className="score-overview-grid" style={{ marginBottom: 28 }}>
              <div className="main-score-col">
                <p className="score-label-sm">Overall Score</p>
                <ScoreRing score={summary.overall_avg} size={140} />
                <div className="readiness-badge">{readiness(summary.overall_avg)}</div>
                <p className="readiness-desc">{summary.questions_done}/{summary.questions_total} questions answered</p>
              </div>
              <div className="breakdown-col">
                <Bar label="Combined Average" value={summary.overall_avg} />
                <Bar label="Video / Body Language" value={summary.video_avg} />
                <Bar label="Audio / Speech & Content" value={summary.audio_avg} />
              </div>
            </div>

            {/* Per-question score table */}
            <p className="section-label" style={{ marginBottom: 10 }}>Question Breakdown</p>
            <div className="q-summary-list">
              {summary.per_question.map(pq => (
                <div key={pq.index} className="q-summary-row">
                  <span className="q-number" style={{ width: 32, height: 32, fontSize: 13 }}>Q{pq.index + 1}</span>
                  <span className="q-summary-text">{pq.question.slice(0, 60)}{pq.question.length > 60 ? "…" : ""}</span>
                  <div className="q-summary-scores">
                    <span style={{ color: scoreColor(pq.video_score) }}>Video: {pq.video_score}</span>
                    <span style={{ color: scoreColor(pq.audio_score) }}>Audio: {pq.audio_score}</span>
                    <span className="q-combined-badge" style={{ background: scoreColor(pq.combined_score) }}>
                      {pq.combined_score}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "questions" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {Object.entries(answers)
              .sort(([a], [b]) => +a - +b)
              .map(([qi, ans]) => (
                <QuestionDetail key={qi} ans={ans} index={+qi} />
              ))}
          </div>
        )}
      </div>

      {/* Printable PDF Modal */}
      <FullPDFReportModal
        isOpen={showPDFModal}
        onClose={() => setShowPDFModal(false)}
        summary={summary}
        answers={answers}
        sessionMeta={{
          date: new Date().toLocaleDateString(),
          category: "Behavioral & Technical Leadership",
        }}
      />
    </div>
  );
}
