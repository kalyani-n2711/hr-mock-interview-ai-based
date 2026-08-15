import React, { useState } from "react";
import { Navbar } from "./components/Navbar";
import { ParticleBackground } from "./components/ParticleBackground";
import { FloatingWords } from "./components/FloatingWords";
import { HeroSection } from "./components/HeroSection";
import { StatsSection } from "./components/StatsSection";
import { AboutSection } from "./components/AboutSection";
import { FeaturesGrid } from "./components/FeaturesGrid";
import { WorkflowTimeline } from "./components/WorkflowTimeline";
import { ArchitectureDiagram } from "./components/ArchitectureDiagram";
import { TechStackGrid } from "./components/TechStackGrid";
import { AIProviderSelector } from "./components/AIProviderSelector";
import { DashboardShowcase } from "./components/DashboardShowcase";
import { AnalyticsView } from "./components/AnalyticsView";
import { DocumentationSection } from "./components/DocumentationSection";
import { FAQSection } from "./components/FAQSection";
import { ContactFooter } from "./components/ContactFooter";

import MockInterview from "./pages/MockInterview";
import AudioPage from "./pages/AudioPage";
import VideoPage from "./pages/VideoPage";
import HistoryPage from "./pages/HistoryPage";

import "./App.css";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");

  // Handler for launching live mock interview tool directly
  const handleStartInterview = () => {
    setActiveTab("live-interview");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--bg-dark)",
        color: "var(--text-main)",
        position: "relative",
        overflowX: "hidden",
      }}
    >
      {/* Dynamic Animated Particle & Neural Line Canvas */}
      <ParticleBackground />

      {/* Floating 3D AI Tech Words */}
      <FloatingWords />

      {/* Sticky Glassmorphic Navbar */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
        }}
        onStartInterview={handleStartInterview}
      />

      {/* Live Tool Tabs Selector Banner if user switches to live tool mode */}
      <div
        style={{
          maxWidth: "1380px",
          margin: "1rem auto 0",
          padding: "0 1.5rem",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(15, 23, 42, 0.8)",
            padding: "6px",
            borderRadius: "100px",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.4)",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => setActiveTab("home")}
            style={{
              background: activeTab === "home" ? "rgba(99, 102, 241, 0.3)" : "transparent",
              border: activeTab === "home" ? "1px solid rgba(99, 102, 241, 0.5)" : "1px solid transparent",
              color: activeTab === "home" ? "#ffffff" : "var(--text-muted)",
              padding: "6px 16px",
              borderRadius: "100px",
              fontSize: "0.8rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            SaaS Showcase Home
          </button>

          <button
            onClick={() => setActiveTab("live-interview")}
            style={{
              background: activeTab === "live-interview" ? "linear-gradient(135deg, #6366f1, #a855f7)" : "transparent",
              border: "none",
              color: activeTab === "live-interview" ? "#ffffff" : "var(--text-muted)",
              padding: "6px 18px",
              borderRadius: "100px",
              fontSize: "0.8rem",
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: activeTab === "live-interview" ? "0 0 15px rgba(99, 102, 241, 0.4)" : "none",
            }}
          >
            Start Live Mock Interview
          </button>

          <button
            onClick={() => setActiveTab("audio")}
            style={{
              background: activeTab === "audio" ? "rgba(0, 242, 254, 0.25)" : "transparent",
              border: activeTab === "audio" ? "1px solid rgba(0, 242, 254, 0.5)" : "1px solid transparent",
              color: activeTab === "audio" ? "#ffffff" : "var(--text-muted)",
              padding: "6px 16px",
              borderRadius: "100px",
              fontSize: "0.8rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Audio Tool
          </button>

          <button
            onClick={() => setActiveTab("video")}
            style={{
              background: activeTab === "video" ? "rgba(168, 85, 247, 0.25)" : "transparent",
              border: activeTab === "video" ? "1px solid rgba(168, 85, 247, 0.5)" : "1px solid transparent",
              color: activeTab === "video" ? "#ffffff" : "var(--text-muted)",
              padding: "6px 16px",
              borderRadius: "100px",
              fontSize: "0.8rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Video Tool
          </button>

          <button
            onClick={() => setActiveTab("history")}
            style={{
              background: activeTab === "history" ? "rgba(16, 185, 129, 0.25)" : "transparent",
              border: activeTab === "history" ? "1px solid rgba(16, 185, 129, 0.5)" : "1px solid transparent",
              color: activeTab === "history" ? "#ffffff" : "var(--text-muted)",
              padding: "6px 16px",
              borderRadius: "100px",
              fontSize: "0.8rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Session History
          </button>
        </div>
      </div>

      {/* Render Main Content depending on selected tab view */}
      <main style={{ position: "relative", zIndex: 1, paddingTop: "1rem" }}>
        {activeTab === "live-interview" && (
          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "1.5rem" }}>
            <MockInterview />
          </div>
        )}

        {activeTab === "audio" && (
          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "1.5rem" }}>
            <AudioPage />
          </div>
        )}

        {activeTab === "video" && (
          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "1.5rem" }}>
            <VideoPage />
          </div>
        )}

        {activeTab === "history" && (
          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "1.5rem" }}>
            <HistoryPage onStartInterview={handleStartInterview} />
          </div>
        )}

        {/* Presentation Showcase Sections */}
        {(activeTab === "home" ||
          activeTab === "features" ||
          activeTab === "workflow" ||
          activeTab === "architecture" ||
          activeTab === "tech" ||
          activeTab === "providers" ||
          activeTab === "dashboard-showcase" ||
          activeTab === "analytics" ||
          activeTab === "docs" ||
          activeTab === "faq" ||
          activeTab === "about") && (
          <>
            <HeroSection
              onStartInterview={handleStartInterview}
              onViewDemo={() => setActiveTab("dashboard-showcase")}
            />
            <StatsSection />
            <AboutSection />
            <FeaturesGrid />
            <WorkflowTimeline />
            <ArchitectureDiagram />
            <TechStackGrid onOpenDocs={() => setActiveTab("docs")} />
            <AIProviderSelector />
            <DashboardShowcase />
            <AnalyticsView />
            <DocumentationSection />
            <FAQSection />
            <ContactFooter onSelectTab={(t) => setActiveTab(t)} />
          </>
        )}
      </main>
    </div>
  );
}
