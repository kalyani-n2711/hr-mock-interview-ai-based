import React, { useRef, useState } from "react";
import { VideoReport, TimelineEntry, VideoEvent } from "../types";

const API = "http://localhost:8000";

interface Props { report: VideoReport; onReset: () => void; }
type Tab = "scores" | "timeline" | "events" | "details";

// ── Score ring ────────────────────────────────────────────────────────────
function ScoreRing({ score }: { score: number }) {
  const r = 44, circ = 2 * Math.PI * r, pct = score / 100;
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

// ── Score bar ─────────────────────────────────────────────────────────────
function ScoreBar({ label, value }: { label: string; value: number }) {
  const color = value >= 76 ? "#10b981" : value >= 61 ? "#f59e0b" : "#ef4444";
  return (
    <div className="breakdown-item">
      <div className="breakdown-labels">
        <span>{label}</span>
        <strong style={{ color }}>{value}%</strong>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${value}%`, background: color }} />
      </div>
    </div>
  );
}

// ── Timeline SVG chart ────────────────────────────────────────────────────
function TimelineChart({ timeline, onSeek }: { timeline: TimelineEntry[]; onSeek: (t: number) => void }) {
  if (!timeline.length) return null;
  const W = 700, H = 130, PAD = 36;
  const maxT = timeline[timeline.length - 1].t || 1;
  const xS = (t: number) => PAD + (t / maxT) * (W - PAD * 2);
  const rowH = (H - 20) / 3;
  const yS = (v: number, row: number) => 10 + row * rowH + (1 - v) * (rowH - 6);
  const norm = (vals: number[], lo: number, hi: number) => vals.map(v => (v - lo) / (hi - lo || 1));

  const eyeVals = timeline.map(e => e.at_camera ? 1 : 0);
  const yawN    = norm(timeline.map(e => Math.abs(e.yaw)), 0, 45);
  const movN    = norm(timeline.map(e => e.movement), 0, 0.1);
  const times   = timeline.map(e => e.t);

  const rows = [
    { vals: eyeVals, color: "#10b981", label: "Eye Contact" },
    { vals: yawN,    color: "#f59e0b", label: "Head Yaw" },
    { vals: movN,    color: "#ef4444", label: "Body Movement" },
  ];

  return (
    <div className="timeline-chart-wrap">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%"
        style={{ display: "block", cursor: "crosshair" }}
        onClick={e => {
          const rect = (e.target as SVGElement).closest("svg")!.getBoundingClientRect();
          const t = ((e.clientX - rect.left - PAD) / (W - PAD * 2)) * maxT;
          onSeek(Math.max(0, Math.min(maxT, t)));
        }}>
        {rows.map(({ vals, color, label }, row) => {
          const pts = vals.map((v, i) => `${xS(times[i])},${yS(v, row)}`).join(" ");
          const base = 10 + (row + 1) * rowH - 6;
          const area = [`${xS(times[0])},${base}`, ...vals.map((v, i) => `${xS(times[i])},${yS(v, row)}`), `${xS(times[times.length - 1])},${base}`].join(" ");
          return (
            <g key={row}>
              <line x1={PAD} y1={10 + row * rowH} x2={W - PAD} y2={10 + row * rowH} stroke="#e2e8f0" strokeWidth="1" />
              <text x={2} y={10 + row * rowH + rowH / 2} fill={color} fontSize="8" dominantBaseline="middle">{label}</text>
              <polygon points={area} fill={color} fillOpacity="0.12" />
              <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" />
            </g>
          );
        })}
        {Array.from({ length: 6 }, (_, i) => {
          const t = (i / 5) * maxT;
          return (
            <g key={i}>
              <line x1={xS(t)} y1={H - 10} x2={xS(t)} y2={H - 6} stroke="#94a3b8" strokeWidth="1" />
              <text x={xS(t)} y={H} fill="#94a3b8" fontSize="8" textAnchor="middle">{t.toFixed(0)}s</text>
            </g>
          );
        })}
      </svg>
      <div className="legend-row">
        {rows.map(r => <span key={r.label} style={{ color: r.color }}>● {r.label}</span>)}
      </div>
    </div>
  );
}

// ── Event log ─────────────────────────────────────────────────────────────
const EVENT_COLORS: Record<string, string> = {
  eye_off: "#ef4444", posture_change: "#f59e0b", hand_burst: "#a855f7", body_movement: "#3b82f6",
};
const EVENT_ICONS: Record<string, string> = {
  eye_off: "👁️", posture_change: "🧍", hand_burst: "✋", body_movement: "🏃",
};
function fmt(t: number) {
  return `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, "0")}`;
}

function EventLog({ events, onSeek }: { events: VideoEvent[]; onSeek: (t: number) => void }) {
  if (!events.length) return <p className="muted">No notable events detected.</p>;
  return (
    <div className="event-list">
      {events.map((ev, i) => (
        <div key={i} className="event-row" style={{ borderLeftColor: EVENT_COLORS[ev.type] || "#94a3b8" }}
          onClick={() => onSeek(ev.start)}>
          <span className="event-icon">{EVENT_ICONS[ev.type] || "⚠️"}</span>
          <div>
            <p className="event-label">{ev.label}</p>
            <p className="event-time">{fmt(ev.start)}{ev.duration > 0 ? ` → ${fmt(ev.end)} (${ev.duration}s)` : ""}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Metric detail panels ──────────────────────────────────────────────────
function MetricDetails({ timeline }: { timeline: TimelineEntry[] }) {
  if (!timeline.length) return null;
  const n = timeline.length;
  const pct = (a: number, b: number) => b === 0 ? "0%" : `${((a / b) * 100).toFixed(1)}%`;

  const dirs: Record<string, number> = {};
  timeline.forEach(e => { dirs[e.eye] = (dirs[e.eye] || 0) + 1; });
  const eyeOff = timeline.filter(e => !e.at_camera).length;

  const yaws = timeline.map(e => Math.abs(e.yaw));
  const avgYaw = (yaws.reduce((a, b) => a + b, 0) / n).toFixed(1);
  const maxYaw = Math.max(...yaws).toFixed(1);

  const postures: Record<string, number> = {};
  timeline.forEach(e => { postures[e.posture] = (postures[e.posture] || 0) + 1; });
  let postureChanges = 0;
  for (let i = 1; i < timeline.length; i++) if (timeline[i].posture !== timeline[i - 1].posture) postureChanges++;

  const movs = timeline.map(e => e.movement);
  const avgMov = (movs.reduce((a, b) => a + b, 0) / n).toFixed(4);
  const maxMov = Math.max(...movs).toFixed(4);
  const highMov = movs.filter(m => m > 0.06).length;

  const gestures: Record<string, number> = {};
  timeline.forEach(e => { gestures[e.gesture] = (gestures[e.gesture] || 0) + 1; });

  const panels = [
    {
      title: "👀 Eye Contact",
      rows: [
        ["Looking away", pct(eyeOff, n), eyeOff / n > 0.3],
        ...Object.entries(dirs).map(([d, c]) => [d.replace(/_/g, " "), pct(c, n), false] as [string, string, boolean]),
      ],
    },
    {
      title: "🧠 Head Pose",
      rows: [
        ["Avg yaw deviation", `${avgYaw}°`, parseFloat(avgYaw) > 15],
        ["Max yaw", `${maxYaw}°`, parseFloat(maxYaw) > 25],
      ],
    },
    {
      title: "🧍 Posture",
      rows: [
        ...Object.entries(postures).map(([p, c]) => [p.replace(/_/g, " "), pct(c, n), p === "slouching"] as [string, string, boolean]),
        ["Posture changes", String(postureChanges), postureChanges > 5],
      ],
    },
    {
      title: "🏃 Body Stability",
      rows: [
        ["Avg movement", avgMov, false],
        ["Max movement", maxMov, parseFloat(maxMov) > 0.06],
        ["High-movement frames", String(highMov), highMov > 5],
      ],
    },
    {
      title: "✋ Hand Gestures",
      rows: Object.entries(gestures).map(([g, c]) => [g, pct(c, n), g === "excessive"] as [string, string, boolean]),
    },
  ];

  return (
    <div className="detail-panels">
      {panels.map(p => (
        <div key={p.title} className="detail-panel glass-card" style={{ padding: 16 }}>
          <p className="section-label">{p.title}</p>
          {p.rows.map(([label, val, bad]) => (
            <div key={String(label)} className="stat-row">
              <span>{label}</span>
              <strong className={bad ? "text-danger" : ""}>{val}</strong>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// ── Main dashboard ────────────────────────────────────────────────────────
export default function VideoDashboard({ report, onReset }: Props) {
  const [tab, setTab] = useState<Tab>("scores");
  const videoRef = useRef<HTMLVideoElement>(null);
  const { report_id, scores, recommendations, generated_at, timeline, events } = report;

  const LABELS: Record<string, string> = {
    eye_contact: "Eye Contact", posture: "Posture", expression: "Expression",
    hand_gesture: "Hand Gesture", body_stability: "Body Stability",
    video_quality: "Video Quality", head_stability: "Head Stability",
  };

  function seekTo(t: number) {
    if (videoRef.current) { videoRef.current.currentTime = t; videoRef.current.play(); }
    setTab("scores");
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: "scores",   label: "📊 Scores" },
    { id: "timeline", label: "📈 Timeline" },
    { id: "events",   label: "⚠️ Events" },
    { id: "details",  label: "🔬 Details" },
  ];

  return (
    <div className="dashboard-wrap">
      <div className="dash-topbar">
        <div>
          <h2 className="dash-title">Video Analysis Report</h2>
          <p className="dash-sub">{new Date(generated_at).toLocaleString()}</p>
        </div>
        <button className="btn-outline" onClick={onReset}>← New Analysis</button>
      </div>

      {/* Annotated video preview */}
      <div className="glass-card video-preview-card">
        <video ref={videoRef} src={`${API}/api/video/preview/${report_id}`}
          controls width="100%" style={{ borderRadius: 8, background: "#000", display: "block" }} />
        <p className="video-caption">Annotated preview — face mesh · pose skeleton · hand tracking · HUD overlay</p>
      </div>

      {/* Overall score */}
      <div className="score-overview-grid glass-card">
        <div className="main-score-col">
          <p className="score-label-sm">OVERALL SCORE</p>
          <ScoreRing score={scores.overall ?? 0} />
          <span className="readiness-badge">{scores.overall >= 80 ? "Strong" : scores.overall >= 60 ? "Good" : "Developing"}</span>
        </div>
        <div className="breakdown-col">
          <p className="score-label-sm">VISUAL METRICS</p>
          {Object.entries(LABELS).map(([k, l]) => (
            <ScoreBar key={k} label={l} value={scores[k] ?? 0} />
          ))}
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
        {tab === "scores" && (
          <div>
            <p className="section-label">RECOMMENDATIONS</p>
            <ul className="styled-list improvements">
              {recommendations.map((r, i) => <li key={i}>{r}</li>)}
            </ul>
          </div>
        )}
        {tab === "timeline" && (
          <div>
            <p className="hint" style={{ marginBottom: 12 }}>Click the chart to jump to that moment in the video.</p>
            <TimelineChart timeline={timeline} onSeek={seekTo} />
          </div>
        )}
        {tab === "events" && (
          <div>
            <p className="hint" style={{ marginBottom: 12 }}>Click an event to jump to that moment in the video.</p>
            <EventLog events={events} onSeek={seekTo} />
          </div>
        )}
        {tab === "details" && <MetricDetails timeline={timeline} />}
      </div>
    </div>
  );
}
