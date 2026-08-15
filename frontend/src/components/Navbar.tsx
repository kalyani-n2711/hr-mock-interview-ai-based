import React, { useState, useEffect } from "react";
import { Cpu, ShieldCheck, Sparkles, ChevronRight, Menu, X } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  onStartInterview: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  onStartInterview,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "features", label: "Features" },
    { id: "workflow", label: "How It Works" },
    { id: "architecture", label: "Architecture" },
    { id: "tech", label: "Technology" },
    { id: "providers", label: "AI Providers" },
    { id: "dashboard-showcase", label: "Dashboard" },
    { id: "analytics", label: "Analytics" },
    { id: "docs", label: "Documentation" },
    { id: "faq", label: "FAQ" },
    { id: "about", label: "About" },
  ];

  const handleNavClick = (id: string) => {
    onSelectTab(id);
    setMobileOpen(false);

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        width: "100%",
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(5, 7, 13, 0.85)" : "rgba(5, 7, 13, 0.4)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: scrolled
          ? "1px solid rgba(255, 255, 255, 0.1)"
          : "1px solid rgba(255, 255, 255, 0.04)",
        boxShadow: scrolled ? "0 10px 30px rgba(0, 0, 0, 0.6)" : "none",
      }}
    >
      <div
        style={{
          maxWidth: "1380px",
          margin: "0 auto",
          padding: "0.85rem 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <div
          onClick={() => handleNavClick("home")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            cursor: "pointer",
            userSelect: "none",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              boxShadow: "0 0 20px rgba(99, 102, 241, 0.5)",
              border: "1px solid rgba(255, 255, 255, 0.3)",
            }}
          >
            <Cpu size={22} />
          </div>
          <div>
            <div
              style={{
                fontFamily: "var(--font-h)",
                fontSize: "1.25rem",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              MockMate <span className="gradient-text-cyan">AI</span>
            </div>
            <div
              style={{
                fontSize: "0.7rem",
                color: "var(--text-muted)",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              Unified Interview Analyzer
            </div>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav
          className="desktop-nav"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            background: "rgba(255, 255, 255, 0.03)",
            padding: "4px 8px",
            borderRadius: "100px",
            border: "1px solid rgba(255, 255, 255, 0.06)",
          }}
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                style={{
                  position: "relative",
                  background: "transparent",
                  border: "none",
                  padding: "6px 14px",
                  borderRadius: "100px",
                  fontSize: "0.82rem",
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? "#ffffff" : "var(--text-muted)",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  outline: "none",
                }}
              >
                {isActive && (
                  <span
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: "100px",
                      background: "linear-gradient(135deg, rgba(99, 102, 241, 0.3) 0%, rgba(168, 85, 247, 0.3) 100%)",
                      border: "1px solid rgba(99, 102, 241, 0.5)",
                      boxShadow: "0 0 12px rgba(99, 102, 241, 0.25)",
                      zIndex: -1,
                    }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "6px 12px",
              borderRadius: "100px",
              background: "rgba(16, 185, 129, 0.1)",
              border: "1px solid rgba(16, 185, 129, 0.3)",
              fontSize: "0.75rem",
              fontWeight: 600,
              color: "#34d399",
            }}
          >
            <ShieldCheck size={14} />
            <span>Local & Offline Ready</span>
          </div>

          <button
            onClick={onStartInterview}
            className="btn-futuristic"
            style={{ padding: "9px 20px", fontSize: "0.85rem" }}
          >
            <Sparkles size={16} />
            <span>Get Started</span>
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="mobile-menu-btn"
            style={{
              background: "transparent",
              border: "1px solid var(--border-glass)",
              color: "#ffffff",
              padding: "8px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          style={{
            background: "rgba(5, 7, 13, 0.96)",
            backdropFilter: "blur(24px)",
            padding: "1.5rem",
            borderBottom: "1px solid var(--border-glass)",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              style={{
                background: activeTab === item.id ? "rgba(99, 102, 241, 0.2)" : "transparent",
                border: activeTab === item.id ? "1px solid rgba(99, 102, 241, 0.4)" : "1px solid transparent",
                color: activeTab === item.id ? "#ffffff" : "var(--text-muted)",
                padding: "10px 16px",
                borderRadius: "10px",
                textAlign: "left",
                fontSize: "0.95rem",
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span>{item.label}</span>
              <ChevronRight size={16} />
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
