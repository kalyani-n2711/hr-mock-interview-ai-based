import React, { useState } from "react";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import {
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Download,
} from "lucide-react";
import { FullPDFReportModal } from "./FullPDFReportModal";

const SafePolarAngleAxis = PolarAngleAxis as any;
const SafePolarRadiusAxis = PolarRadiusAxis as any;
const SafePolarGrid = PolarGrid as any;
const SafeRadar = Radar as any;

const radarData = [
  { subject: "STAR Logic", A: 92, fullMark: 100 },
  { subject: "Speech Pace", A: 85, fullMark: 100 },
  { subject: "Clarity", A: 95, fullMark: 100 },
  { subject: "Posture", A: 88, fullMark: 100 },
  { subject: "Eye Contact", A: 90, fullMark: 100 },
  { subject: "Confidence", A: 94, fullMark: 100 },
];

const timelineData = [
  { time: "0s", eyeContact: 95, posture: 90, audioPace: 140 },
  { time: "10s", eyeContact: 92, posture: 85, audioPace: 145 },
  { time: "20s", eyeContact: 88, posture: 92, audioPace: 138 },
  { time: "30s", eyeContact: 94, posture: 94, audioPace: 142 },
  { time: "40s", eyeContact: 90, posture: 89, audioPace: 150 },
  { time: "50s", eyeContact: 96, posture: 95, audioPace: 144 },
];

export const DashboardShowcase: React.FC = () => {
  const [showPDFModal, setShowPDFModal] = useState(false);

  const sampleSummary = {
    overall_avg: 92,
    video_avg: 90,
    audio_avg: 94,
    questions_done: 3,
    questions_total: 3,
    per_question: [
      { index: 0, question: "Tell me about a time when you handled a production outage under high pressure.", combined_score: 94, video_score: 92, audio_score: 96 },
      { index: 1, question: "How do you handle architectural disagreements with senior tech leads?", combined_score: 90, video_score: 88, audio_score: 92 },
      { index: 2, question: "Describe a project where you had to balance speed versus code quality.", combined_score: 92, video_score: 90, audio_score: 94 },
    ]
  };

  const sampleAnswers = {
    0: {
      question: "Tell me about a time when you handled a production outage under high pressure.",
      combined_score: 94,
      video_score: 92,
      audio_score: 96,
      video: { report_id: "r1", scores: { posture: 92 }, recommendations: ["Maintain upright shoulder posture"], generated_at: "", timeline: [], events: [] },
      audio: {
        question: "Tell me about a time when you handled a production outage under high pressure.",
        transcript: "During a major production database outage impacting 40% of active enterprise users, I stepped in as incident lead. I isolated broken connection pool parameters, deployed an emergency hotfix patch, and restored full system functionality in 14 minutes, preventing $50k revenue loss.",
        metrics: { duration_sec: 45, word_count: 52, wpm: 142, pauses_count: 2, long_pauses: 0, average_pause_sec: 0.5, total_pause_time: 1.0, fillers_count: 0, filler_percentage: 0, most_frequent_filler: "", clarity_percentage: 96, voice_pitch: "normal", voice_volume: "good", voice_energy: "high", voice_confidence: 94 },
        scores: { overall_score: 96, interview_readiness: "Excellent", answer_quality: 38, speech_delivery: 29, language_quality: 19, communication_effectiveness: 10, relevance: 10, structure: 10, clarity: 10, professionalism: 10, examples: 10, confidence: 10, conciseness: 10, grammar: 10, vocabulary: 10 },
        level_info: { level: "Pro", meaning: "Excellent" },
        strengths: ["Clear STAR quantification", "Excellent speech delivery pace", "Zero filler sounds"],
        suggestions: ["Maintain direct eye contact when concluding final sentence"],
        recommendations: [],
        next_practice_steps: [],
        star_analysis: { is_behavioral: true, situation: true, situation_feedback: "S", task: true, task_feedback: "T", action: true, action_feedback: "A", result: true, result_feedback: "R" },
        unclear_words: [],
        filler_counts: {}
      }
    },
    1: {
      question: "How do you handle architectural disagreements with senior tech leads?",
      combined_score: 90,
      video_score: 88,
      audio_score: 92,
      video: { report_id: "r2", scores: { posture: 88 }, recommendations: ["Keep head level during listening"], generated_at: "", timeline: [], events: [] },
      audio: {
        question: "How do you handle architectural disagreements with senior tech leads?",
        transcript: "When I disagreed with our lead architect on adopting GraphQL versus REST API for mobile payloads, I built a benchmark performance test suite comparing payload latency and developer ergonomics. The data convinced stakeholders to adopt a hybrid approach.",
        metrics: { duration_sec: 40, word_count: 48, wpm: 138, pauses_count: 1, long_pauses: 0, average_pause_sec: 0.4, total_pause_time: 0.4, fillers_count: 1, filler_percentage: 1.5, most_frequent_filler: "like", clarity_percentage: 94, voice_pitch: "normal", voice_volume: "good", voice_energy: "high", voice_confidence: 90 },
        scores: { overall_score: 92, interview_readiness: "Excellent", answer_quality: 36, speech_delivery: 28, language_quality: 18, communication_effectiveness: 10, relevance: 10, structure: 10, clarity: 10, professionalism: 10, examples: 10, confidence: 10, conciseness: 10, grammar: 10, vocabulary: 10 },
        level_info: { level: "Pro", meaning: "Excellent" },
        strengths: ["Data-driven decision making", "Calm vocal tone"],
        suggestions: ["Slight head tilt noticed during conclusion"],
        recommendations: [],
        next_practice_steps: [],
        star_analysis: { is_behavioral: true, situation: true, situation_feedback: "S", task: true, task_feedback: "T", action: true, action_feedback: "A", result: true, result_feedback: "R" },
        unclear_words: [],
        filler_counts: {}
      }
    }
  };

  return (
    <section
      id="dashboard-showcase"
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
        <span className="section-tag">RECRUITER DASHBOARD SHOWCASE</span>
        <h2 className="section-title">
          Unified Multi-Modal <span className="gradient-text-aurora">Evaluation Report</span>
        </h2>
        <p className="section-subtitle" style={{ margin: "12px auto 0" }}>
          Instant deep-dive analytics combining 3D vision landmark telemetry, audio transcription pacing, and behavioral STAR framework breakdowns.
        </p>

        {/* Download PDF CTA Button in Showcase */}
        <div style={{ marginTop: "1.75rem", display: "flex", justifyContent: "center" }}>
          <button
            onClick={() => setShowPDFModal(true)}
            className="btn-futuristic"
            style={{ padding: "12px 28px", fontSize: "0.95rem" }}
          >
            <Download size={18} />
            <span>Download Sample PDF Report with STAR & Warning Analysis</span>
          </button>
        </div>
      </div>

      {/* Main Report Dashboard Wrapper */}
      <div
        className="glass-panel"
        style={{
          padding: "2.5rem",
          borderRadius: "28px",
          border: "1px solid rgba(99, 102, 241, 0.3)",
          boxShadow: "0 25px 70px -15px rgba(99, 102, 241, 0.2)",
          background: "linear-gradient(145deg, rgba(15, 23, 42, 0.95) 0%, rgba(8, 12, 22, 0.98) 100%)",
        }}
      >
        {/* Top Summary Bar */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1.5rem",
            paddingBottom: "2rem",
            marginBottom: "2rem",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
            alignItems: "center",
          }}
        >
          {/* Main Circular Score Gauge */}
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div style={{ position: "relative", width: 88, height: 88 }}>
              <svg width="88" height="88" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.1)"
                  strokeWidth="3.2"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="url(#showcaseGrad)"
                  strokeWidth="3.2"
                  strokeDasharray="92, 100"
                />
                <defs>
                  <linearGradient id="showcaseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00f2fe" />
                    <stop offset="100%" stopColor="#6366f1" />
                  </linearGradient>
                </defs>
              </svg>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-h)",
                  fontWeight: 900,
                  fontSize: "1.3rem",
                  color: "#ffffff",
                }}
              >
                92%
              </div>
            </div>

            <div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                COMPOSITE MATCH SCORE
              </div>
              <div style={{ fontSize: "1.4rem", fontWeight: 800, color: "#34d399" }}>
                Exceptional Readiness
              </div>
              <div style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                60% Audio + 40% Vision Weight
              </div>
            </div>
          </div>

          {/* Quick Metrics */}
          <div style={{ background: "rgba(255, 255, 255, 0.03)", padding: "1rem", borderRadius: "16px", border: "1px solid rgba(255, 255, 255, 0.06)" }}>
            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>SPEECH PACE</div>
            <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "#00f2fe" }}>142 WPM (Optimal)</div>
            <div style={{ fontSize: "0.75rem", color: "#34d399" }}>Normal conversational cadence</div>
          </div>

          <div style={{ background: "rgba(255, 255, 255, 0.03)", padding: "1rem", borderRadius: "16px", border: "1px solid rgba(255, 255, 255, 0.06)" }}>
            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>EYE CONTACT SCORE</div>
            <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "#818cf8" }}>94% Maintained</div>
            <div style={{ fontSize: "0.75rem", color: "#34d399" }}>Consistent camera focus</div>
          </div>

          <div style={{ background: "rgba(255, 255, 255, 0.03)", padding: "1rem", borderRadius: "16px", border: "1px solid rgba(255, 255, 255, 0.06)" }}>
            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>STAR ALIGNMENT</div>
            <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "#c084fc" }}>4 / 4 Pillars Verified</div>
            <div style={{ fontSize: "0.75rem", color: "#34d399" }}>Situation, Task, Action, Result</div>
          </div>
        </div>

        {/* Charts Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "2rem",
            marginBottom: "2.5rem",
          }}
        >
          {/* Radar Chart Card */}
          <div
            style={{
              background: "rgba(255, 255, 255, 0.02)",
              borderRadius: "20px",
              padding: "1.5rem",
              border: "1px solid rgba(255, 255, 255, 0.06)",
            }}
          >
            <h4
              style={{
                fontFamily: "var(--font-h)",
                fontSize: "1.1rem",
                fontWeight: 800,
                color: "#ffffff",
                marginBottom: "1rem",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <BarChart3 size={18} color="#6366f1" />
              <span>Multi-Dimensional Skill Radar</span>
            </h4>

            <div style={{ width: "100%", height: 260 }}>
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <SafePolarGrid stroke="rgba(255, 255, 255, 0.1)" />
                  <SafePolarAngleAxis dataKey="subject" stroke="#a5b4fc" tick={{ fontSize: 11 }} />
                  <SafePolarRadiusAxis angle={30} domain={[0, 100]} stroke="rgba(255, 255, 255, 0.2)" />
                  <SafeRadar name="Candidate Score" dataKey="A" stroke="#00f2fe" fill="#00f2fe" fillOpacity={0.35} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Vision & Posture Area Timeline Chart */}
          <div
            style={{
              background: "rgba(255, 255, 255, 0.02)",
              borderRadius: "20px",
              padding: "1.5rem",
              border: "1px solid rgba(255, 255, 255, 0.06)",
            }}
          >
            <h4
              style={{
                fontFamily: "var(--font-h)",
                fontSize: "1.1rem",
                fontWeight: 800,
                color: "#ffffff",
                marginBottom: "1rem",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <TrendingUp size={18} color="#00f2fe" />
              <span>Real-Time Posture & Eye Tracking Timeline</span>
            </h4>

            <div style={{ width: "100%", height: 260 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timelineData}>
                  <XAxis dataKey="time" stroke="rgba(255, 255, 255, 0.3)" tick={{ fontSize: 11 }} />
                  <YAxis domain={[60, 100]} stroke="rgba(255, 255, 255, 0.3)" tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(15, 23, 42, 0.95)",
                      border: "1px solid rgba(99, 102, 241, 0.4)",
                      borderRadius: "10px",
                      fontSize: "0.8rem",
                    }}
                  />
                  <Area type="monotone" dataKey="eyeContact" stroke="#00f2fe" fill="rgba(0, 242, 254, 0.25)" name="Eye Contact %" />
                  <Area type="monotone" dataKey="posture" stroke="#a855f7" fill="rgba(168, 85, 247, 0.25)" name="Posture Score %" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Strengths & Weaknesses Breakdown Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {/* Strengths */}
          <div
            style={{
              background: "rgba(16, 185, 129, 0.05)",
              border: "1px solid rgba(16, 185, 129, 0.25)",
              borderRadius: "18px",
              padding: "1.5rem",
            }}
          >
            <h4
              style={{
                fontFamily: "var(--font-h)",
                fontSize: "1.1rem",
                fontWeight: 800,
                color: "#34d399",
                marginBottom: "1rem",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <CheckCircle2 size={18} />
              <span>Key Strengths Identified</span>
            </h4>

            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.88rem", color: "var(--text-main)" }}>
              <li style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                <span style={{ color: "#34d399", fontWeight: 800 }}>•</span>
                <span>Clear STAR quantification: Articulated exact 42% latency reduction metric.</span>
              </li>
              <li style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                <span style={{ color: "#34d399", fontWeight: 800 }}>•</span>
                <span>Stable eye contact: Maintained direct camera gaze over 94% of answer duration.</span>
              </li>
              <li style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                <span style={{ color: "#34d399", fontWeight: 800 }}>•</span>
                <span>Minimal filler words: Zero 'um' or 'ah' hesitation sounds detected by Whisper STT.</span>
              </li>
            </ul>
          </div>

          {/* Actionable Improvements */}
          <div
            style={{
              background: "rgba(251, 146, 60, 0.05)",
              border: "1px solid rgba(251, 146, 60, 0.25)",
              borderRadius: "18px",
              padding: "1.5rem",
            }}
          >
            <h4
              style={{
                fontFamily: "var(--font-h)",
                fontSize: "1.1rem",
                fontWeight: 800,
                color: "#fb923c",
                marginBottom: "1rem",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <AlertTriangle size={18} />
              <span>Actionable Recommendation Cues</span>
            </h4>

            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.88rem", color: "var(--text-main)" }}>
              <li style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                <span style={{ color: "#fb923c", fontWeight: 800 }}>•</span>
                <span>Head tilt angle: Slight 5-degree left head tilt noticed during conclusion segment.</span>
              </li>
              <li style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                <span style={{ color: "#fb923c", fontWeight: 800 }}>•</span>
                <span>Pacing variation: Speech rate accelerated slightly to 160 WPM during technical section.</span>
              </li>
              <li style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                <span style={{ color: "#fb923c", fontWeight: 800 }}>•</span>
                <span>Conclusion tie-back: Add explicit mention of lessons learned in final sentence.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Printable PDF Modal */}
      <FullPDFReportModal
        isOpen={showPDFModal}
        onClose={() => setShowPDFModal(false)}
        summary={sampleSummary}
        answers={sampleAnswers}
        sessionMeta={{
          date: new Date().toLocaleDateString(),
          category: "Behavioral & Technical Architecture Review",
          sessionId: "DEMO-SAMPLE-REPORT-2026",
        }}
      />
    </section>
  );
};
