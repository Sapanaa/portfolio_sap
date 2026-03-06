import { useState, useEffect, useRef } from "react";
import useBreakpoint from "../hooks/useBreakpoint";
import {SectionLabel} from "../hooks/SectionLabel";


function DecisionCard({ title, points, accent }) {
  return (
    <div style={{
      flex: 1, minWidth: 140,
      background: `${accent}06`,
      border: `1px solid ${accent}22`,
      borderRadius: 10, padding: "12px 14px",
    }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: "#1c1009", marginBottom: 8 }}>{title}</div>
      {points.map((p) => (
        <div key={p} style={{ display: "flex", gap: 7, alignItems: "flex-start", marginBottom: 5 }}>
          <span style={{ color: accent, fontSize: 10, marginTop: 2, flexShrink: 0 }}>▸</span>
          <span style={{ fontSize: 11, color: "#57534e", lineHeight: 1.5 }}>{p}</span>
        </div>
      ))}
    </div>
  );
}

function LimitationRow({ text }) {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "8px 10px", borderRadius: 7, background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.12)" }}>
      <span style={{ fontSize: 11, color: "#ef4444", flexShrink: 0, marginTop: 1 }}>⚠</span>
      <span style={{ fontSize: 12, color: "#57534e", lineHeight: 1.5 }}>{text}</span>
    </div>
  );
}

function StatPill({ value, label, accent }) {
  return (
    <div style={{
      background: `${accent}10`, border: `1px solid ${accent}28`,
      borderRadius: 10, padding: "8px 14px", textAlign: "center",
    }}>
      <div style={{ fontSize: 18, fontWeight: 900, color: accent, lineHeight: 1, fontFamily: "Georgia, serif" }}>{value}</div>
      <div style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", fontWeight: 600, letterSpacing: "0.1em", fontFamily: "monospace", marginTop: 3 }}>{label}</div>
    </div>
  );
}

function TechPill({ name, accent }) {
  return (
    <span style={{
      fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 20,
      background: `${accent}12`, border: `1px solid ${accent}28`, color: accent,
      fontFamily: "monospace", whiteSpace: "nowrap", letterSpacing: "0.03em",
    }}>{name}</span>
  );
}

export default function RecommenderModal({ closeModal }) {
  const { isMobile } = useBreakpoint();
  const [visible, setVisible] = useState(false);
  const overlayRef = useRef(null);
  const ACCENT = "#e11d48";
  const ACCENT2 = "#f97316";
  const p = isMobile ? "16px 14px" : "26px 32px";

  useEffect(() => { requestAnimationFrame(() => setVisible(true)); }, []);
  const close = () => { setVisible(false); setTimeout(() => closeModal?.(), 260); };
  const handleOverlayClick = (e) => { if (e.target === overlayRef.current) close(); };

  const ARCH = [
    { icon: "🖥️", label: "Streamlit UI", sub: "Frontend" },
    { icon: "⚡", label: "FastAPI Backend", sub: "REST API" },
    { icon: "🧠", label: "TF-IDF Engine", sub: "NLP · Sparse Sim." },
    { icon: "🎬", label: "TMDB API", sub: "Metadata" },
    { icon: "📦", label: "Response", sub: "Ranked Results" },
  ];

  return (
    <>

      {/* overlay */}
      <div ref={overlayRef} onClick={handleOverlayClick} style={{
        position: "fixed", inset: 0,
        background: "rgba(4,2,8,0.82)",
        backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 9999, padding: isMobile ? 0 : 20,
        opacity: visible ? 1 : 0, transition: "opacity 0.25s ease",
      }}>

        {/* card */}
        <div style={{
          width: "100%", maxWidth: 680,
          maxHeight: isMobile ? "100dvh" : "90vh",
          height: isMobile ? "100dvh" : "auto",
          background: "#fff8f8",
          borderRadius: isMobile ? 0 : 18,
          overflow: "hidden",
          display: "flex", flexDirection: "column",
          boxShadow: "0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(225,29,72,0.15)",
          transform: visible ? "translateY(0) scale(1)" : "translateY(24px) scale(0.97)",
          transition: "transform 0.28s cubic-bezier(0.22,1,0.36,1)",
        }}>

          {/* ── HEADER ── */}
          <div style={{
            background: "linear-gradient(135deg,#0a0008 0%,#1a0012 50%,#2d0a1e 100%)",
            padding: isMobile ? "22px 18px 20px" : "28px 32px 24px",
            position: "relative", overflow: "hidden", flexShrink: 0,
          }}>
            {/* grid */}
            <div aria-hidden style={{
              position: "absolute", inset: 0,
              backgroundImage: "linear-gradient(rgba(225,29,72,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(225,29,72,0.05) 1px,transparent 1px)",
              backgroundSize: "30px 30px",
              maskImage: "linear-gradient(to bottom,transparent,rgba(0,0,0,0.5) 40%,transparent)",
              WebkitMaskImage: "linear-gradient(to bottom,transparent,rgba(0,0,0,0.5) 40%,transparent)",
            }} />
            {/* glow */}
            <div aria-hidden style={{
              position: "absolute", top: -60, right: -40, width: 260, height: 260, borderRadius: "50%",
              background: "radial-gradient(circle,rgba(225,29,72,0.22),transparent 70%)", pointerEvents: "none",
            }} />
            <div aria-hidden style={{
              position: "absolute", bottom: -40, left: -30, width: 180, height: 180, borderRadius: "50%",
              background: "radial-gradient(circle,rgba(249,115,22,0.14),transparent 70%)", pointerEvents: "none",
            }} />

            {/* close */}
            <button onClick={close} style={{
              position: "absolute", top: 14, right: 14,
              width: 28, height: 28, borderRadius: "50%",
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.6)", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, zIndex: 2,
            }}>×</button>

            <div style={{ position: "relative", zIndex: 1 }}>
              {/* tags */}
              <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
                {[["NLP · RecSys", "#e11d48"], ["Full-Stack ML", "#f97316"], ["Streamlit · FastAPI", "#a78bfa"]].map(([lbl, clr]) => (
                  <span key={lbl} style={{
                    fontSize: 9, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase",
                    color: clr, background: `${clr}15`, border: `1px solid ${clr}40`,
                    padding: "3px 8px", borderRadius: 4, fontFamily: "monospace",
                  }}>{lbl}</span>
                ))}
              </div>

              <h2 style={{
                fontFamily: "'Syne', Georgia, serif", fontWeight: 900,
                fontSize: isMobile ? 19 : 24, color: "#fff", margin: 0,
                lineHeight: 1.2, letterSpacing: "-0.02em",
              }}>
                Movie Recommendation
                <br /><span style={{ color: "#fb7185" }}>Engine & Full-Stack App</span>
              </h2>

              <p style={{
                color: "rgba(255,255,255,0.48)", marginTop: 9, fontSize: 13, lineHeight: 1.6,
                maxWidth: 460, fontFamily: "'DM Sans', sans-serif",
              }}>
                Production-ready NLP pipeline serving hybrid TF-IDF recommendations for 45k+ movies,
                with real-time TMDB metadata enrichment and a full-stack deployment.
              </p>

              {/* stats */}
            
            </div>
          </div>

          {/* ── BODY ── */}
          <div style={{
            overflowY: "auto", flex: 1, padding: p,
            display: "flex", flexDirection: "column", gap: 28,
            fontFamily: "'DM Sans', sans-serif",
            background: "#fff8f8",
          }}>

            {/* BUSINESS CONTEXT */}
            <section>
              <SectionLabel color={ACCENT}>Business Context</SectionLabel>
              <p style={{ fontSize: 13, lineHeight: 1.75, color: "#57534e", margin: "0 0 12px" }}>
                Recommendation systems are critical infrastructure for streaming platforms — directly
                driving <strong style={{ color: "#1c1009" }}>engagement, watch time, retention, and content discovery</strong>.
                This project simulates a production-ready pipeline focused on scalable similarity
                computation and hybrid ranking strategies.
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {[["📈","User Engagement"],["⏱️","Watch Time"],["🔄","Retention"],["🔍","Discovery"]].map(([icon, lbl]) => (
                  <div key={lbl} style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 10px", borderRadius: 8, background: `${ACCENT}08`, border: `1px solid ${ACCENT}20` }}>
                    <span style={{ fontSize: 13 }}>{icon}</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: "#57534e", fontFamily: "monospace" }}>{lbl}</span>
                  </div>
                ))}
              </div>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,rgba(225,29,72,0.15),transparent)" }} />

            {/* SYSTEM ARCHITECTURE */}
            <section>
              <SectionLabel color={ACCENT}>System Architecture</SectionLabel>
              <div style={{
                background: "#fff0f2", border: "1px solid rgba(225,29,72,0.12)",
                borderRadius: 12, padding: "18px 14px",
                display: "flex", alignItems: "flex-start", justifyContent: "space-between",
                gap: 4, position: "relative",
              }}>
                {ARCH.map((step, i) => (
                  <div key={step.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, position: "relative" }}>
                    <div style={{
                      width: 46, height: 46, borderRadius: 11,
                      background: `${ACCENT}10`, border: `1px solid ${ACCENT}28`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 19, marginBottom: 7,
                    }}>{step.icon}</div>
                    <div style={{ fontSize: 10.5, fontWeight: 700, color: "#1c1009", textAlign: "center", lineHeight: 1.3 }}>{step.label}</div>
                    <div style={{ fontSize: 9.5, color: "#78716c", textAlign: "center", marginTop: 2, fontFamily: "monospace" }}>{step.sub}</div>
                    {i < ARCH.length - 1 && (
                      <div style={{
                        position: "absolute", right: -8, top: 14,
                        fontSize: 12, color: `${ACCENT}60`, fontWeight: 700,
                      }}>›</div>
                    )}
                  </div>
                ))}
              </div>
              <p style={{ fontSize: 12, color: "#a8a29e", marginTop: 8, lineHeight: 1.6 }}>
                Streamlit frontend → FastAPI backend → TF-IDF recommender → TMDB enrichment → ranked response.
              </p>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,rgba(225,29,72,0.15),transparent)" }} />

            {/* MODELING DECISIONS */}
            <section>
              <SectionLabel color={ACCENT}>Modeling Decisions</SectionLabel>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <DecisionCard accent={ACCENT} title="Why TF-IDF?" points={[
                  "Efficient for large sparse datasets",
                  "Emphasises rare but informative keywords",
                  "Interpretable similarity signals",
                ]} />
                <DecisionCard accent={ACCENT2} title="Why N-Grams?" points={[
                  "(1,2)-grams capture phrases like \"science fiction\"",
                  "Improves semantic grouping",
                  "Better context vs unigrams alone",
                ]} />
                <DecisionCard accent="#a78bfa" title="Sparse Matrices?" points={[
                  "Avoids full 45K × 45K similarity matrix",
                  "On-demand computation only",
                  "Significantly lower memory usage",
                ]} />
              </div>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,rgba(225,29,72,0.15),transparent)" }} />

            {/* KEY HIGHLIGHTS */}
            <section>
              <SectionLabel color={ACCENT}>Key Highlights</SectionLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  ["🎯", "45K+ movies", "End-to-end NLP-based recommendation system at scale."],
                  ["⚡", "Sparse similarity", "Efficient on-demand computation — no precomputed full matrix."],
                  ["🔀", "Hybrid ranking", "Combines cosine similarity score with movie ratings for better results."],
                  ["🌐", "TMDB integration", "Real-time third-party API enrichment for posters, overviews, ratings."],
                  ["☁️", "Cloud deployment", "Full-stack ML app with Streamlit frontend and FastAPI backend deployed."],
                ].map(([icon, title, desc]) => (
                  <div key={title} style={{
                    display: "flex", gap: 10, alignItems: "flex-start",
                    padding: "10px 12px", borderRadius: 8,
                    background: "rgba(225,29,72,0.04)", border: "1px solid rgba(225,29,72,0.09)",
                  }}>
                    <span style={{ fontSize: 15, flexShrink: 0, marginTop: 1 }}>{icon}</span>
                    <div>
                      <span style={{ fontSize: 13, fontWeight: 700, color: "#1c1009" }}>{title}</span>
                      <span style={{ fontSize: 12, color: "#78716c" }}> — {desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,rgba(225,29,72,0.15),transparent)" }} />

            {/* LIMITATIONS */}
            <section>
              <SectionLabel color="#f97316">Limitations & Future Work</SectionLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                <LimitationRow text="Content-based only — no user personalization or collaborative filtering." />
                <LimitationRow text="TF-IDF captures lexical similarity but not deep semantic meaning (no embeddings)." />
                <LimitationRow text="No collaborative filtering — user-item interaction data not used." />
                <LimitationRow text="External TMDB API calls may introduce latency in production." />
              </div>
              <p style={{ fontSize: 12, color: "#a8a29e", marginTop: 10, lineHeight: 1.6, fontStyle: "italic" }}>
                These limitations define the roadmap — adding user embeddings, collaborative signals, and caching would be the natural next steps.
              </p>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,rgba(225,29,72,0.15),transparent)" }} />

            {/* TECH STACK */}
            <section>
              <SectionLabel color={ACCENT}>Tech Stack</SectionLabel>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 4 }}>
                {["Python","Scikit-learn","TF-IDF","Pandas","NumPy","FastAPI","Streamlit","TMDB API","Sparse Matrices"].map(t => (
                  <TechPill key={t} name={t} accent={t === "FastAPI" ? "#f97316" : t === "Streamlit" ? "#a78bfa" : ACCENT} />
                ))}
              </div>
            </section>

            {/* CTA */}
            <div style={{
              background: "linear-gradient(135deg,#1c0a10,#2d0a1e)",
              borderRadius: 12, padding: "16px 20px",
              display: "flex", alignItems: "center", justifyContent: "space-between",
              flexWrap: "wrap", gap: 12,
              border: "1px solid rgba(225,29,72,0.2)",
            }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", fontFamily: "'Syne', serif" }}>View Source Code</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>NLP pipeline · FastAPI backend · Streamlit UI</div>
              </div>
              <a href="#" style={{
                fontSize: 12, fontWeight: 700, color: "#fff",
                background: "linear-gradient(135deg,#e11d48,#be123c)",
                border: "none", borderRadius: 8, padding: "9px 18px",
                cursor: "pointer", textDecoration: "none",
                fontFamily: "monospace", letterSpacing: "0.04em",
                boxShadow: "0 4px 14px rgba(225,29,72,0.45)", display: "inline-block",
              }}>
                GitHub →
              </a>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
