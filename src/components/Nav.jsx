import { useState } from "react";
import useBreakpoint from "../hooks/useBreakpoint";

export default function Nav() {
  const { isMobile } = useBreakpoint();
  const [menuOpen, setMenuOpen] = useState(false);
  const links = ["About", "Skills", "Experience", "Projects", "Contact"];
  const scroll = (id) => { document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };

  return (
    <>
      <nav style={{ position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 100, display: "flex", alignItems: "center", gap: isMobile ? 0 : 26, padding: isMobile ? "10px 18px" : "11px 26px", borderRadius: 100, background: "rgba(7,9,15,0.9)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.07)", boxShadow: "0 4px 30px rgba(0,0,0,0.5)", whiteSpace: "nowrap" }}>
        <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 15, color: "#e0f2fe", marginRight: isMobile ? 0 : 10 }}>SD</span>
        {!isMobile && links.map(l => <span key={l} className="nav-link" onClick={() => scroll(l)}>{l}</span>)}
        {isMobile && (
          <button onClick={() => setMenuOpen(true)} style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer", marginLeft: 14, fontSize: 20, display: "flex", alignItems: "center", paddingTop: 1 }}>☰</button>
        )}
      </nav>

      {menuOpen && (
        <div className="mobile-menu" onClick={() => setMenuOpen(false)}>
          <button onClick={() => setMenuOpen(false)} style={{ position: "absolute", top: 18, right: 22, background: "none", border: "none", color: "#475569", fontSize: 26, cursor: "pointer" }}>×</button>
          {links.map(l => <span key={l} className="mobile-nav-link" onClick={() => scroll(l)}>{l}</span>)}
        </div>
      )}
    </>
  );
}