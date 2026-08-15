import React, { useState, useEffect } from "react";
import axios from "axios";
import { HistorySession, InterviewSession } from "../types";
import CombinedReport from "../components/CombinedReport";

const API = "http://localhost:8000";

interface Props {
  onStartInterview: () => void;
}

export default function HistoryPage({ onStartInterview }: Props) {
  const [sessions, setSessions] = useState<HistorySession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedSession, setSelectedSession] = useState<InterviewSession | null>(null);
  const [sortBy, setSortBy] = useState<"date_desc" | "date_asc" | "score_desc" | "score_asc">("date_desc");

  async function fetchHistory() {
    setLoading(true);
    setError("");
    try {
      const { data } = await axios.get(`${API}/api/interview/history`);
      setSessions(data);
    } catch (err: any) {
      setError("Failed to load history list. Please ensure the backend is running.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchHistory();
  }, []);

  async function viewSession(sessionId: string) {
    setLoading(true);
    try {
      const { data } = await axios.get(`${API}/api/interview/history/${sessionId}`);
      setSelectedSession(data);
    } catch (err: any) {
      alert("Failed to load session details: " + (err.response?.data?.detail ?? err.message));
    } finally {
      setLoading(false);
    }
  }

  async function deleteSession(sessionId: string, e: React.MouseEvent) {
    e.stopPropagation();
    if (!window.confirm("Are you sure you want to delete this session from history?")) return;

    try {
      await axios.delete(`${API}/api/interview/history/${sessionId}`);
      setSessions(sessions.filter(s => s.session_id !== sessionId));
    } catch (err: any) {
      alert("Failed to delete session: " + (err.response?.data?.detail ?? err.message));
    }
  }

  const sortedSessions = [...sessions].sort((a, b) => {
    const timeA = new Date(a.started_at || a.completed_at || 0).getTime();
    const timeB = new Date(b.started_at || b.completed_at || 0).getTime();
    const scoreA = a.summary?.overall_avg ?? 0;
    const scoreB = b.summary?.overall_avg ?? 0;

    if (sortBy === "date_desc") return timeB - timeA;
    if (sortBy === "date_asc") return timeA - timeB;
    if (sortBy === "score_desc") return scoreB - scoreA;
    if (sortBy === "score_asc") return scoreA - scoreB;
    return 0;
  });

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "—";
    try {
      return new Date(dateStr).toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      });
    } catch {
      return dateStr;
    }
  };

  const scoreColor = (s: number) =>
    s >= 75 ? "var(--success)" : s >= 50 ? "var(--warning)" : "var(--danger)";

  if (selectedSession && selectedSession.summary) {
    return (
      <CombinedReport
        summary={selectedSession.summary}
        answers={selectedSession.answers}
        questions={selectedSession.questions}
        onRestart={() => setSelectedSession(null)}
      />
    );
  }

  return (
    <div className="history-page">
      <div className="dash-topbar" style={{ marginBottom: 20 }}>
        <div>
          <h2 className="dash-title">Interview History</h2>
          <p className="dash-sub">Review and analyze your past mock interview sessions</p>
        </div>
        {sessions.length > 0 && (
          <div className="history-controls" style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <label style={{ fontSize: 13, color: "var(--text-2)" }}>Sort By:</label>
            <select value={sortBy} onChange={e => setSortBy(e.target.value as any)} style={{ padding: "6px 12px", borderRadius: 8, fontSize: 13, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)" }}>
              <option value="date_desc">Newest First</option>
              <option value="date_asc">Oldest First</option>
              <option value="score_desc">Highest Score</option>
              <option value="score_asc">Lowest Score</option>
            </select>
          </div>
        )}
      </div>

      {loading && sessions.length === 0 ? (
        <div className="glass-card welcome-card">
          <div className="spinner-wrap"><div className="spinner" /></div>
          <h2>Loading History…</h2>
        </div>
      ) : error ? (
        <div className="glass-card welcome-card" style={{ borderLeft: "4px solid var(--danger)" }}>
          <div className="welcome-icon" style={{ background: "rgba(239, 68, 68, 0.1)", color: "var(--danger)" }}>
            !
          </div>
          <h2>Error</h2>
          <p>{error}</p>
          <button className="btn-primary" onClick={fetchHistory} style={{ marginTop: 12 }}>
            Retry Loading
          </button>
        </div>
      ) : sortedSessions.length === 0 ? (
        <div className="glass-card welcome-card">
          <div className="welcome-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="3" width="20" height="14" rx="2"/>
              <path d="M8 21h8M12 17v4"/><circle cx="12" cy="10" r="3"/>
            </svg>
          </div>
          <h2>No Past Sessions</h2>
          <p>You haven't completed any mock interviews yet. Start one now to track your performance!</p>
          <button className="btn-primary" onClick={onStartInterview} style={{ marginTop: 16 }}>
            Start First Interview
          </button>
        </div>
      ) : (
        <div className="history-list glass-card" style={{ padding: 0, overflow: "hidden" }}>
          <div className="q-summary-list" style={{ marginTop: 0 }}>
            {sortedSessions.map(s => (
              <div
                key={s.session_id}
                className="q-summary-row"
                style={{ cursor: "pointer", transition: "background 0.2s" }}
                onClick={() => viewSession(s.session_id)}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span className="q-number" style={{ width: "auto", padding: "2px 8px", height: "auto", borderRadius: 4, fontSize: 11, fontWeight: 600 }}>
                      {s.category}
                    </span>
                    <span style={{ fontSize: 14, fontWeight: 500, color: "var(--text)" }}>
                      {formatDate(s.started_at)}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--text-3)" }}>
                    {s.summary ? `${s.summary.questions_done} question(s) answered` : "No questions answered"}
                  </div>
                </div>

                <div className="q-summary-scores" style={{ gap: 16, alignItems: "center" }}>
                  {s.summary && (
                    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                      <span style={{ fontSize: 12, color: "var(--text-3)" }}>Avg Score:</span>
                      <span
                        className="q-combined-badge"
                        style={{
                          background: scoreColor(s.summary.overall_avg),
                          fontWeight: 700,
                          fontSize: 14,
                          marginRight: 8
                        }}
                      >
                        {s.summary.overall_avg}
                      </span>
                    </div>
                  )}
                  <button
                    className="btn-danger"
                    onClick={(e) => deleteSession(s.session_id, e)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 8,
                      fontSize: 12,
                      background: "rgba(239, 68, 68, 0.1)",
                      color: "var(--danger)",
                      border: "none",
                      cursor: "pointer",
                      fontWeight: 500
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
