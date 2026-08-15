import React, { useState } from "react";
import MockInterview from "./pages/MockInterview";
import AudioPage from "./pages/AudioPage";
import VideoPage from "./pages/VideoPage";
import HistoryPage from "./pages/HistoryPage";
import "./App.css";

type Tab = "mock" | "audio" | "video" | "history";

export default function App() {
  const [tab, setTab] = useState<Tab>("mock");

  return (
    <div className="app-container">
      <div className="glow-bg" />

      <header className="app-header">
        <div className="logo-area">
          <div className="logo-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="2" y="3" width="20" height="14" rx="2"/>
              <path d="M8 21h8M12 17v4"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
          </div>
          <div>
            <h1>MockMate AI</h1>
            <p className="tagline">Mock Interview · Speech · Body Language Analysis</p>
          </div>
        </div>
        <div className="system-status">
          <span className="status-dot" />
          MockMate AI Active
        </div>
      </header>

      <div className="mode-tabs">
        <button className={`mode-tab ${tab === "mock" ? "active" : ""}`} onClick={() => setTab("mock")}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="3" width="20" height="14" rx="2"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          Mock Interview
        </button>
        <button className={`mode-tab ${tab === "audio" ? "active" : ""}`} onClick={() => setTab("audio")}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
          </svg>
          Audio Analysis
        </button>
        <button className={`mode-tab ${tab === "video" ? "active" : ""}`} onClick={() => setTab("video")}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="3" width="20" height="14" rx="2"/>
            <path d="M8 21h8M12 17v4"/>
          </svg>
          Video Analysis
        </button>
        <button className={`mode-tab ${tab === "history" ? "active" : ""}`} onClick={() => setTab("history")}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
          History
        </button>
      </div>

      <main className="workspace">
        {tab === "mock"  && <MockInterview />}
        {tab === "audio" && <AudioPage />}
        {tab === "video" && <VideoPage />}
        {tab === "history" && <HistoryPage onStartInterview={() => setTab("mock")} />}
      </main>
    </div>
  );
}
