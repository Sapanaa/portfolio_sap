import { ME } from "../data/data";
import useBreakpoint from "../hooks/useBreakpoint";
import { useState } from "react";

export default function Hero() {
  const { isMobile, isTablet } = useBreakpoint();
  const [mouse, setMouse] = useState({ x: "50%", y: "50%" });

  return (
    <section
      id="about"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        padding: isMobile ? "96px 20px 56px" : isTablet ? "110px 32px 70px" : "120px 40px 80px",
        background: "radial-gradient(ellipse at 20% 0%, #0d1229 0%, #07090f 60%)",
      }}
      onMouseMove={e => !isMobile && setMouse({ x: e.clientX + "px", y: e.clientY + "px" })}
    >
      {/* Grid */}
      <div style={{ position:"absolute", inset:0, pointerEvents:"none", backgroundImage:"linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)", backgroundSize:"60px 60px" }} />
      {!isMobile && <div className="hero-glow" style={{ left: mouse.x, top: mouse.y }} />}
      <div style={{ position:"absolute", top:"15%", right:"8%", width: isMobile?140:260, height: isMobile?140:260, borderRadius:"50%", background:"radial-gradient(circle, rgba(99,102,241,0.08), transparent 70%)", pointerEvents:"none" }} />

      <div style={{ maxWidth:1100, margin:"0 auto", width:"100%", position:"relative", zIndex:1 }}>
        <div style={{ display:"flex", flexDirection: isMobile?"column-reverse":"row", alignItems: isMobile?"flex-start":"center", gap: isMobile?28:isTablet?36:56, justifyContent:"space-between" }}>

          {/* ── TEXT ── */}
          <div style={{ flex:1 }}>

            {/* Available badge */}
            <div className="hero-animate" style={{ animationDelay:"0.05s", display:"flex", alignItems:"center", gap:9, marginBottom:18 }}>
              <span style={{ width:7, height:7, borderRadius:"50%", background:"#34d399", animation:"pulse-dot 2s infinite", display:"inline-block" }} />
              <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:"#34d399", fontWeight:600, letterSpacing:"0.1em", textTransform:"uppercase" }}>
                Available for work · {ME.location}
              </span>
            </div>

            {/* Name */}
            <h1 className="hero-animate" style={{ animationDelay:"0.12s", fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize: isMobile?"clamp(38px,12vw,56px)":"clamp(44px,6vw,74px)", color:"#e0f2fe", letterSpacing:"-0.04em", lineHeight:1.0, marginBottom:16 }}>
              {ME.name.split(" ").map((w, i) => (
                <span key={i} style={{ display:"block", color: i===1?"#6366f1":"#e0f2fe" }}>{w}</span>
              ))}
            </h1>

            {/* Tagline */}
            <p className="hero-animate" style={{ animationDelay:"0.2s", fontFamily:"'Epilogue',sans-serif", fontSize: isMobile?14:16, color:"#475569", lineHeight:1.75, maxWidth:500, marginBottom:28 }}>
              {ME.tagline}
            </p>

            {/* ── ALL 3 BUTTONS in one aligned flex row ── */}
            <div className="hero-animate" style={{ animationDelay:"0.28s", display:"flex", flexWrap:"wrap", gap:10, alignItems:"center", marginBottom:24 }}>

              {/* 1. View My Work */}
              <button
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior:"smooth" })}
                style={{ height:42, padding:"0 22px", borderRadius:10, fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:13, background:"linear-gradient(135deg,#6366f1,#8b5cf6)", color:"white", border:"none", cursor:"pointer", boxShadow:"0 0 24px rgba(99,102,241,0.35)", transition:"all .25s", whiteSpace:"nowrap" }}
                onMouseEnter={e => { e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow="0 8px 28px rgba(99,102,241,0.5)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="0 0 24px rgba(99,102,241,0.35)"; }}
              >
                View My Work
              </button>

              {/* 2. Resume Download */}
              <a
                href={ME.resume ?? "/resume.pdf"}
                download
                style={{ height:42, padding:"0 18px", borderRadius:10, fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:13, background:"rgba(52,211,153,0.08)", border:"1px solid rgba(52,211,153,0.3)", color:"#34d399", textDecoration:"none", display:"inline-flex", alignItems:"center", gap:7, transition:"all .25s", whiteSpace:"nowrap", boxSizing:"border-box" }}
                onMouseEnter={e => { e.currentTarget.style.background="rgba(52,211,153,0.16)"; e.currentTarget.style.borderColor="rgba(52,211,153,0.65)"; e.currentTarget.style.transform="translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background="rgba(52,211,153,0.08)"; e.currentTarget.style.borderColor="rgba(52,211,153,0.3)"; e.currentTarget.style.transform="none"; }}
              >
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" style={{ flexShrink:0 }}>
                  <path d="M7 1v8M4 6l3 3 3-3" stroke="#34d399" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 11h10" stroke="#34d399" strokeWidth="1.6" strokeLinecap="round"/>
                </svg>
                Resume
              </a>

              {/* 3. GitHub */}
              <a
                href={ME.github}
                target="_blank"
                rel="noreferrer"
                style={{ height:42, padding:"0 18px", borderRadius:10, fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:13, background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.1)", color:"#94a3b8", textDecoration:"none", display:"inline-flex", alignItems:"center", transition:"all .25s", whiteSpace:"nowrap", boxSizing:"border-box" }}
                onMouseEnter={e => { e.currentTarget.style.color="#e2e8f0"; e.currentTarget.style.borderColor="rgba(255,255,255,0.22)"; }}
                onMouseLeave={e => { e.currentTarget.style.color="#94a3b8"; e.currentTarget.style.borderColor="rgba(255,255,255,0.1)"; }}
              >
                GitHub ↗
              </a>

            </div>

            {/* Social links */}
            <div className="hero-animate" style={{ animationDelay:"0.36s", display:"flex", gap:18, flexWrap:"wrap" }}>
              {[
                { label:"github.com/Sapanaa", href: ME.github },
                { label: ME.email,            href:`mailto:${ME.email}` },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                  style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10, color:"#334155", textDecoration:"none", transition:"color .2s" }}
                  onMouseEnter={e => e.currentTarget.style.color="#6366f1"}
                  onMouseLeave={e => e.currentTarget.style.color="#334155"}
                >
                  {s.label}
                </a>
              ))}
            </div>

          </div>

          {/* ── AVATAR ── */}
          <div className="hero-animate" style={{ animationDelay:"0.14s", flexShrink:0 }}>
            <div style={{ position:"relative", width: isMobile?110:isTablet?160:200 }}>
              <div style={{ borderRadius:"50%", background:"linear-gradient(135deg,#6366f1,#8b5cf6,#06b6d4)", padding:2 }}>
                <div style={{ borderRadius:"50%", background:"#07090f", padding:3 }}>
                  <img src={ME.avatar} alt={ME.name} style={{ width:"100%", aspectRatio:"1", borderRadius:"50%", objectFit:"cover", display:"block" }} />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}