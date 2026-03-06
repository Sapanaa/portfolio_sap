import { useState, useEffect, useRef } from "react";
import useBreakpoint from "../hooks/useBreakpoint";
const ACCENT  = "#d97706";
const ACCENT2 = "#b45309";
const ACCENT3 = "#92400e";
import { SectionLabel } from "../hooks/SectionLabel";

function InsightRow({ icon, text }) {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "10px 12px", borderRadius: 8, background: `${ACCENT}06`, border: `1px solid ${ACCENT}20` }}>
      <span style={{ fontSize: 15, flexShrink: 0, marginTop: 1 }}>{icon}</span>
      <span style={{ fontSize: 13, color: "#44362a", lineHeight: 1.6 }}>{text}</span>
    </div>
  );
}

function TechPill({ name, accent = ACCENT }) {
  return (
    <span style={{ fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 20, background: `${accent}10`, border: `1px solid ${accent}28`, color: accent, fontFamily: "'JetBrains Mono', monospace", whiteSpace: "nowrap", letterSpacing: "0.03em" }}>
      {name}
    </span>
  );
}

const KPIS = [
  { value: "4,000", label: "Customers Analysed" },
  { value: "5",     label: "Cities Covered"     },
  { value: "3",     label: "Dashboard Pages"    },
  { value: "12+",   label: "KPIs Tracked"       },
];

const INSIGHTS = [
  { icon: "🏙️", text: "Metro cities drive the majority of online spend across all categories." },
  { icon: "👤", text: "Age 25–45 is the highest-value transaction segment — prime credit card target." },
  { icon: "🛒", text: "Bills, groceries, and travel dominate spending — key merchant partnerships." },
  { icon: "💳", text: "High-income customers show strong premium card adoption potential." },
];

const WORKFLOW = [
  { icon: "📥", label: "Data Ingestion", sub: "4K customer records" },
  { icon: "🔍", label: "Segmentation", sub: "City · Age · Income" },
  { icon: "📊", label: "DAX Measures", sub: "Custom KPIs" },
  { icon: "🖥️", label: "Power BI Report", sub: "3-page dashboard" },
  { icon: "🎯", label: "Strategy Brief", sub: "Exec recommendations" },
];

export default function BankModal({ closeModal }) {
  const { isMobile } = useBreakpoint();
  const [visible, setVisible] = useState(false);
  const overlayRef = useRef(null);
  const p = isMobile ? "16px 14px" : "26px 32px";

  useEffect(() => { requestAnimationFrame(() => setVisible(true)); }, []);
  const close = () => { setVisible(false); setTimeout(() => closeModal?.(), 260); };
  const handleOverlayClick = (e) => { if (e.target === overlayRef.current) close(); };

  return (
    <div ref={overlayRef} onClick={handleOverlayClick} style={{ position: "fixed", inset: 0, background: "rgba(6,4,1,0.82)", backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999, padding: isMobile ? 0 : 20, opacity: visible ? 1 : 0, transition: "opacity 0.25s ease" }}>

      <div style={{ width: "100%", maxWidth: 680, maxHeight: isMobile ? "100dvh" : "90vh", height: isMobile ? "100dvh" : "auto", background: "#fffbf0", borderRadius: isMobile ? 0 : 18, overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(217,119,6,0.18)", transform: visible ? "translateY(0) scale(1)" : "translateY(24px) scale(0.97)", transition: "transform 0.28s cubic-bezier(0.22,1,0.36,1)" }}>

        {/* HEADER */}
        <div style={{ background: "linear-gradient(135deg,#1a1005 0%,#2d1f08 50%,#3b2810 100%)", padding: isMobile ? "22px 18px 20px" : "28px 32px 24px", position: "relative", overflow: "hidden", flexShrink: 0 }}>
          <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(245,158,11,0.06) 1px,transparent 1px),linear-gradient(90deg,rgba(245,158,11,0.06) 1px,transparent 1px)", backgroundSize: "28px 28px", maskImage: "linear-gradient(to bottom,transparent,rgba(0,0,0,0.5) 40%,transparent)", WebkitMaskImage: "linear-gradient(to bottom,transparent,rgba(0,0,0,0.5) 40%,transparent)" }} />
          <div aria-hidden style={{ position: "absolute", top: -50, right: -40, width: 240, height: 240, borderRadius: "50%", background: "radial-gradient(circle,rgba(245,158,11,0.22),transparent 70%)", pointerEvents: "none" }} />
          <div aria-hidden style={{ position: "absolute", bottom: -40, left: -20, width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle,rgba(180,83,9,0.16),transparent 70%)", pointerEvents: "none" }} />

          <button onClick={close} style={{ position: "absolute", top: 14, right: 14, width: 28, height: 28, borderRadius: "50%", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.6)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, zIndex: 2 }}>×</button>

          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
              {[["Power BI · Finance","#fbbf24"],["DAX · SQL","#fdba74"],["Analytics Strategy","#c4b5fd"]].map(([lbl,clr]) => (
                <span key={lbl} style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: clr, background: `${clr}15`, border: `1px solid ${clr}40`, padding: "3px 8px", borderRadius: 4, fontFamily: "monospace" }}>{lbl}</span>
              ))}
            </div>

            <h2 style={{ fontFamily: "'Syne', Georgia, serif", fontWeight: 900, fontSize: isMobile ? 19 : 24, color: "#fff", margin: 0, lineHeight: 1.2, letterSpacing: "-0.02em" }}>
              Mitron Bank
              <br /><span style={{ color: "#fcd34d" }}>Strategic Analytics Dashboard</span>
            </h2>

            <p style={{ color: "rgba(255,255,255,0.48)", marginTop: 9, fontSize: 13, lineHeight: 1.6, maxWidth: 460, fontFamily: "'DM Sans', sans-serif" }}>
              Pilot analytics engagement — 4,000 customers, 5 cities, uncovering spending patterns to guide Mitron Bank's new credit card launch strategy.
            </p>

            <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
              {KPIS.map(({ value, label }) => (
                <div key={label} style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "5px 11px", textAlign: "center" }}>
                  <div style={{ fontSize: 13, fontWeight: 800, color: "#fcd34d", fontFamily: "'Syne', serif" }}>{value}</div>
                  <div style={{ fontSize: 9, color: "rgba(255,255,255,0.32)", fontWeight: 600, letterSpacing: "0.1em", fontFamily: "monospace", marginTop: 1 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BODY */}
        <div style={{ overflowY: "auto", flex: 1, padding: p, display: "flex", flexDirection: "column", gap: 28, fontFamily: "'DM Sans', sans-serif", background: "#fffbf0" }}>

          {/* PROBLEM */}
          <section>
            <SectionLabel color={ACCENT}>Problem Statement</SectionLabel>
            <p style={{ fontSize: 13, lineHeight: 1.75, color: "#57534e", margin: 0, padding: "12px 14px", borderRadius: 9, background: "#fef9ee", border: "1px solid #fde68a" }}>
              Mitron Bank wanted to launch a new line of credit cards and commissioned a pilot analysis on <strong style={{ color: "#1a1005" }}>4,000 customers across five cities</strong>, identifying spending behavior, segment opportunities, and strategic fit before committing to a full engagement.
            </p>
          </section>

          <div style={{ height: 1, background: "linear-gradient(90deg,rgba(217,119,6,0.2),transparent)" }} />

          {/* WORKFLOW */}
          <section>
            <SectionLabel color={ACCENT}>Analytics Workflow</SectionLabel>
            <div style={{ background: "#fef3c7", border: "1px solid rgba(217,119,6,0.18)", borderRadius: 12, padding: "16px 12px" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 4 }}>
                {WORKFLOW.map((step, i) => (
                  <div key={step.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, position: "relative" }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: `${ACCENT}12`, border: `1px solid ${ACCENT}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, marginBottom: 6 }}>{step.icon}</div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: "#1a1005", textAlign: "center", lineHeight: 1.3 }}>{step.label}</div>
                    <div style={{ fontSize: 9, color: "#78716c", textAlign: "center", marginTop: 2, fontFamily: "monospace" }}>{step.sub}</div>
                    {i < WORKFLOW.length - 1 && <div style={{ position: "absolute", right: -10, top: 13, fontSize: 14, color: `${ACCENT}60`, fontWeight: 700 }}>›</div>}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div style={{ height: 1, background: "linear-gradient(90deg,rgba(217,119,6,0.2),transparent)" }} />

          {/* INSIGHTS */}
          <section>
            <SectionLabel color={ACCENT}>Key Insights</SectionLabel>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {INSIGHTS.map((ins, i) => <InsightRow key={i} {...ins} />)}
            </div>
          </section>

          <div style={{ height: 1, background: "linear-gradient(90deg,rgba(217,119,6,0.2),transparent)" }} />

          {/* LIVE DASHBOARD */}
          <section>
            <SectionLabel color={ACCENT}>Live Power BI Dashboard</SectionLabel>
            <div style={{ borderRadius: 12, overflow: "hidden", border: `1px solid ${ACCENT}30`, boxShadow: `0 4px 24px ${ACCENT}15`, height: isMobile ? "52vw" : "46vh", minHeight: 200 }}>
              <iframe
                title="Mitron Bank"
                width="100%" height="100%" allowFullScreen
                src="https://app.powerbi.com/view?r=eyJrIjoiYjgyZWM0MmQtZTY5MS00YTUzLTlhNDUtNDBhZDcyODllYjJhIiwidCI6ImU0YmQ2OWZmLWU2ZjctNGMyZS1iMjQ3LTQxYjU0YmEyNDkwZSIsImMiOjh9"
                style={{ border: "none", display: "block" }}
              />
            </div>
            <p style={{ fontSize: 11.5, color: "#a8a29e", marginTop: 8, lineHeight: 1.6 }}>
              Interactive dashboard — filter by city, age group, and spending category.
            </p>
          </section>

          <div style={{ height: 1, background: "linear-gradient(90deg,rgba(217,119,6,0.2),transparent)" }} />

          {/* TECH STACK */}
          <section>
            <SectionLabel color={ACCENT}>Tech Stack</SectionLabel>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 4 }}>
              {[["Power BI",ACCENT],["DAX",ACCENT],["SQL",ACCENT2],["Excel",ACCENT2],["Data Modelling",ACCENT3],["KPI Design",ACCENT3]].map(([name,clr]) => (
                <TechPill key={name} name={name} accent={clr} />
              ))}
            </div>
          </section>

          {/* CTA */}
          <div style={{ background: "linear-gradient(135deg,#1a1005,#2d1f08)", borderRadius: 12, padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, border: "1px solid rgba(245,158,11,0.2)" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", fontFamily: "'Syne', serif" }}>View Project Files</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.38)", marginTop: 2 }}>Power BI report · DAX measures · data model</div>
            </div>
            <a href="#" style={{ fontSize: 12, fontWeight: 700, color: "#1a1005", background: "linear-gradient(135deg,#fbbf24,#d97706)", border: "none", borderRadius: 8, padding: "9px 18px", cursor: "pointer", textDecoration: "none", fontFamily: "monospace", letterSpacing: "0.04em", boxShadow: "0 4px 14px rgba(245,158,11,0.45)", display: "inline-block" }}>
              GitHub →
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}
