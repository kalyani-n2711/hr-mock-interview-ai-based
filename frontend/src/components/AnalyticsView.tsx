import React, { useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import {
  BarChart3,
  TrendingUp,
  Award,
} from "lucide-react";

const weeklyProgressData = [
  { day: "Mon", score: 72, speechClarity: 70, posture: 75, eyeContact: 78 },
  { day: "Tue", score: 78, speechClarity: 76, posture: 80, eyeContact: 82 },
  { day: "Wed", score: 81, speechClarity: 82, posture: 85, eyeContact: 84 },
  { day: "Thu", score: 86, speechClarity: 88, posture: 87, eyeContact: 89 },
  { day: "Fri", score: 89, speechClarity: 90, posture: 91, eyeContact: 92 },
  { day: "Sat", score: 92, speechClarity: 94, posture: 92, eyeContact: 95 },
  { day: "Sun", score: 94, speechClarity: 95, posture: 94, eyeContact: 96 },
];

const starDistribution = [
  { name: "Situation (S)", value: 92, color: "#6366f1" },
  { name: "Task (T)", value: 88, color: "#00f2fe" },
  { name: "Action (A)", value: 95, color: "#a855f7" },
  { name: "Result (R)", value: 90, color: "#10b981" },
];

const metricComparisonData = [
  { metric: "Speech Clarity", current: 95, baseline: 70 },
  { metric: "Confidence", current: 92, baseline: 65 },
  { metric: "Body Language", current: 90, baseline: 68 },
  { metric: "Eye Contact", current: 96, baseline: 72 },
  { metric: "Posture", current: 94, baseline: 74 },
  { metric: "Hand Gestures", current: 88, baseline: 60 },
];

export const AnalyticsView: React.FC = () => {
  const [timeRange, setTimeRange] = useState("week");

  return (
    <section
      id="analytics"
      style={{
        padding: "5rem 1.5rem",
        maxWidth: "1380px",
        margin: "0 auto",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Section Header */}
      <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
        <span className="section-tag">ANALYTICS & METRICS</span>
        <h2 className="section-title">
          Performance <span className="gradient-text-indigo">Analytics Suite</span>
        </h2>
        <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
          Track candidate progression, STAR behavioral breakdown, speech clarity, and body language posture over historical interview sessions.
        </p>
      </div>

      {/* Time Range Filter Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          marginBottom: "3rem",
        }}
      >
        {[
          { id: "week", label: "This Week" },
          { id: "month", label: "Past Month" },
          { id: "all", label: "All-Time History" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTimeRange(t.id)}
            style={{
              background: timeRange === t.id ? "rgba(99, 102, 241, 0.25)" : "rgba(255, 255, 255, 0.03)",
              border: timeRange === t.id ? "1px solid rgba(99, 102, 241, 0.5)" : "1px solid rgba(255, 255, 255, 0.08)",
              color: timeRange === t.id ? "#ffffff" : "var(--text-muted)",
              padding: "8px 20px",
              borderRadius: "100px",
              fontSize: "0.85rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Grid of Analytics Charts */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          gap: "1.75rem",
          marginBottom: "3rem",
        }}
      >
        {/* Weekly Progress Line Chart */}
        <div
          className="glass-panel"
          style={{
            padding: "1.75rem",
            borderRadius: "24px",
            border: "1px solid rgba(255, 255, 255, 0.08)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "1.25rem",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-h)",
                fontSize: "1.15rem",
                fontWeight: 800,
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <TrendingUp size={20} color="#00f2fe" />
              <span>Overall Score Progression</span>
            </h3>

            <span style={{ fontSize: "0.78rem", color: "#34d399", fontWeight: 700 }}>
              +22% Improvement
            </span>
          </div>

          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyProgressData}>
                <XAxis dataKey="day" stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 11 }} />
                <YAxis domain={[50, 100]} stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    background: "rgba(15, 23, 42, 0.95)",
                    border: "1px solid rgba(0, 242, 254, 0.4)",
                    borderRadius: "10px",
                  }}
                />
                <Line type="monotone" dataKey="score" stroke="#00f2fe" strokeWidth={3} dot={{ r: 4, fill: "#00f2fe" }} name="Composite Score" />
                <Line type="monotone" dataKey="eyeContact" stroke="#818cf8" strokeWidth={2} strokeDasharray="4 4" name="Eye Contact %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Current vs Baseline Bar Chart */}
        <div
          className="glass-panel"
          style={{
            padding: "1.75rem",
            borderRadius: "24px",
            border: "1px solid rgba(255, 255, 255, 0.08)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "1.25rem",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-h)",
                fontSize: "1.15rem",
                fontWeight: 800,
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <BarChart3 size={20} color="#a855f7" />
              <span>Current vs Baseline Cues</span>
            </h3>

            <span style={{ fontSize: "0.78rem", color: "#a855f7", fontWeight: 700 }}>
              6 Sub-Metrics
            </span>
          </div>

          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metricComparisonData}>
                <XAxis dataKey="metric" stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 10 }} />
                <YAxis domain={[0, 100]} stroke="rgba(255,255,255,0.3)" tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    background: "rgba(15, 23, 42, 0.95)",
                    border: "1px solid rgba(168, 85, 247, 0.4)",
                    borderRadius: "10px",
                  }}
                />
                <Bar dataKey="baseline" fill="rgba(255,255,255,0.15)" name="First Session" radius={[4, 4, 0, 0]} />
                <Bar dataKey="current" fill="#a855f7" name="Current Session" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* STAR Framework Distribution Pie Chart */}
        <div
          className="glass-panel"
          style={{
            padding: "1.75rem",
            borderRadius: "24px",
            border: "1px solid rgba(255, 255, 255, 0.08)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "1.25rem",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-h)",
                fontSize: "1.15rem",
                fontWeight: 800,
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <Award size={20} color="#10b981" />
              <span>STAR Pillar Mastery Breakdown</span>
            </h3>

            <span style={{ fontSize: "0.78rem", color: "#34d399", fontWeight: 700 }}>
              91.2% Avg STAR
            </span>
          </div>

          <div style={{ width: "100%", height: 260, display: "flex", alignItems: "center" }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={starDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {starDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "rgba(15, 23, 42, 0.95)",
                    border: "1px solid rgba(16, 185, 129, 0.4)",
                    borderRadius: "10px",
                  }}
                />
                <Legend verticalAlign="bottom" height={36} formatter={(value) => <span style={{ color: "#ffffff", fontSize: "0.78rem" }}>{value}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};
