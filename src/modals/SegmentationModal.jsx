import { useState, useEffect, useRef } from "react";

// ── Breakpoint hook ──────────────────────────────────────────────────────────
function useBreakpoint() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );
  useEffect(() => {
    const fn = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return { isMobile };
}

// ── Section label ────────────────────────────────────────────────────────────
function SectionLabel({ children, color = "#b45309" }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
      <span
        style={{
          width: 3,
          height: 14,
          borderRadius: 2,
          background: color,
          display: "inline-block",
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color,
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        {children}
      </span>
    </div>
  );
}

// ── Screenshot placeholder ───────────────────────────────────────────────────
function Screenshot({ src, label, height = 180 }) {
  const [failed, setFailed] = useState(false);
  return failed || !src ? (
    <div
      style={{
        width: "100%",
        height,
        borderRadius: 10,
        background: "linear-gradient(135deg,#1c1008 0%,#2d1f0e 100%)",
        border: "1px solid rgba(255,255,255,0.06)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        color: "rgba(255,255,255,0.2)",
        fontSize: 11,
        fontFamily: "'JetBrains Mono', monospace",
        marginTop: 8,
      }}
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
      <span>{label}</span>
    </div>
  ) : (
    <img
      src={src}
      alt={label}
      onError={() => setFailed(true)}
      style={{ width: "100%", borderRadius: 10, marginTop: 8, display: "block" }}
    />
  );
}

// ── Segment row ──────────────────────────────────────────────────────────────
const SEGMENT_META = [
  { emoji: "💳", color: "#d97706", bg: "#fffbeb", border: "#fcd34d" },
  { emoji: "🛍️", color: "#0369a1", bg: "#f0f9ff", border: "#7dd3fc" },
  { emoji: "🏷️", color: "#065f46", bg: "#ecfdf5", border: "#6ee7b7" },
  { emoji: "🏠", color: "#7c3aed", bg: "#f5f3ff", border: "#c4b5fd" },
  { emoji: "🪑", color: "#be185d", bg: "#fdf2f8", border: "#f9a8d4" },
  { emoji: "👗", color: "#0f766e", bg: "#f0fdfa", border: "#5eead4" },
  { emoji: "👑", color: "#b45309", bg: "#fffbeb", border: "#fbbf24" },
];

function SegmentRow({ n, name, signature, focus, meta, delay }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div
      style={{
        display: "flex",
        gap: 12,
        alignItems: "flex-start",
        padding: "10px 12px",
        borderRadius: 10,
        background: meta.bg,
        border: `1px solid ${meta.border}`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateX(0)" : "translateX(-10px)",
        transition: "opacity 0.3s ease, transform 0.3s ease",
      }}
    >
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          background: `${meta.color}18`,
          border: `1px solid ${meta.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 15,
          flexShrink: 0,
        }}
      >
        {meta.emoji}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span
            style={{
              fontSize: 9,
              fontWeight: 700,
              fontFamily: "'JetBrains Mono', monospace",
              color: meta.color,
              background: `${meta.color}15`,
              border: `1px solid ${meta.color}30`,
              padding: "2px 6px",
              borderRadius: 4,
              letterSpacing: "0.1em",
            }}
          >
            {String(n).padStart(2, "0")}
          </span>
          <span style={{ fontSize: 13, fontWeight: 700, color: "#1c1008" }}>{name}</span>
        </div>
        <p style={{ fontSize: 11, color: "#78716c", margin: "3px 0 0", lineHeight: 1.5 }}>
          {signature}
        </p>
        <div style={{ marginTop: 5 }}>
          <span
            style={{
              fontSize: 10,
              fontWeight: 600,
              color: meta.color,
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            → {focus}
          </span>
        </div>
      </div>
    </div>
  );
}

// ── Pipeline step ────────────────────────────────────────────────────────────
function PipelineStep({ n, title, desc }) {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
      <div
        style={{
          width: 26,
          height: 26,
          borderRadius: "50%",
          background: "linear-gradient(135deg,#b45309,#d97706)",
          color: "#fff",
          fontSize: 11,
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          marginTop: 1,
          fontFamily: "'JetBrains Mono', monospace",
          boxShadow: "0 2px 8px rgba(180,83,9,0.35)",
        }}
      >
        {n}
      </div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#1c1008", lineHeight: 1.3 }}>{title}</div>
        <div style={{ fontSize: 12, color: "#78716c", marginTop: 2, lineHeight: 1.5 }}>{desc}</div>
      </div>
    </div>
  );
}

// ── Tech pill ────────────────────────────────────────────────────────────────
const TECH_META = {
  Python:          { bg: "#fef9c3", border: "#fde047", color: "#713f12" },
  Pandas:          { bg: "#fff7ed", border: "#fdba74", color: "#7c2d12" },
  NumPy:           { bg: "#eff6ff", border: "#93c5fd", color: "#1e3a8a" },
  "Scikit-learn":  { bg: "#f0fdf4", border: "#86efac", color: "#14532d" },
  MiniSom:         { bg: "#fdf4ff", border: "#e879f9", color: "#701a75" },
  Seaborn:         { bg: "#fdf2f8", border: "#f9a8d4", color: "#831843" },
  Matplotlib:      { bg: "#fff1f2", border: "#fda4af", color: "#881337" },
  UMAP:            { bg: "#ecfdf5", border: "#6ee7b7", color: "#065f46" },
  DBSCAN:          { bg: "#f5f3ff", border: "#c4b5fd", color: "#4c1d95" },
};

function TechPill({ name }) {
  const c = TECH_META[name] || { bg: "#fafaf9", border: "#d6d3d1", color: "#44403c" };
  return (
    <span
      style={{
        fontSize: 11,
        fontWeight: 600,
        padding: "4px 10px",
        borderRadius: 20,
        background: c.bg,
        border: `1px solid ${c.border}`,
        color: c.color,
        fontFamily: "'JetBrains Mono', monospace",
        whiteSpace: "nowrap",
        letterSpacing: "0.02em",
      }}
    >
      {name}
    </span>
  );
}

// ── Validation method card ───────────────────────────────────────────────────
function ValidationCard({ icon, title, desc }) {
  return (
    <div
      style={{
        flex: 1,
        minWidth: 120,
        background: "#fffbf5",
        border: "1px solid #fde68a",
        borderRadius: 10,
        padding: "12px 14px",
      }}
    >
      <div style={{ fontSize: 18, marginBottom: 6 }}>{icon}</div>
      <div style={{ fontSize: 12, fontWeight: 700, color: "#1c1008", marginBottom: 4 }}>{title}</div>
      <div style={{ fontSize: 11, color: "#78716c", lineHeight: 1.5 }}>{desc}</div>
    </div>
  );
}

// ── Main Modal ───────────────────────────────────────────────────────────────
export default function SegmentationModal({ closeModal }) {
  const { isMobile } = useBreakpoint();
  const [visible, setVisible] = useState(false);
  const overlayRef = useRef(null);
  const ACCENT = "#b45309";
  const p = isMobile ? "16px 14px" : "26px 34px";

  useEffect(() => { requestAnimationFrame(() => setVisible(true)); }, []);

  const close = () => {
    setVisible(false);
    setTimeout(() => closeModal?.(), 260);
  };

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) close();
  };

  const SEGMENTS = [
    { name: "Affluent Digital Spenders",       signature: "High AOV · High digital engagement · Low in-store",    focus: "Digital optimisation — premium UX, app-first" },
    { name: "Premium Frequent Shoppers",        signature: "High frequency · Moderate-high basket · Omnichannel",  focus: "Increase basket size — bundles, subscription tiers" },
    { name: "Value-Oriented Appliance Buyers",  signature: "Infrequent · High-value single purchases · Price-sensitive", focus: "Discount campaigns — seasonal promos, financing" },
    { name: "Offline Home-Focused Families",    signature: "Low digital adoption · High in-store · Home category", focus: "In-store promotions — loyalty cards, events" },
    { name: "Mid-Income Home Buyers",           signature: "Moderate spend · Home goods affinity · Cross-channel",  focus: "Cross-selling — complementary product recs" },
    { name: "Fashion-Oriented Mid Spenders",    signature: "Fashion-dominant · Trend-responsive · Digital-native",  focus: "Trend campaigns — influencer drops, new arrivals" },
    { name: "Luxury Omnichannel VIPs",          signature: "Highest LTV · Both channels · Low price sensitivity",  focus: "Premium retention — concierge, VIP events" },
  ];

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=JetBrains+Mono:wght@400;600;700&family=DM+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap"
        rel="stylesheet"
      />

      {/* Overlay */}
      <div
        ref={overlayRef}
        onClick={handleOverlayClick}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(12,8,4,0.78)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 9999,
          padding: isMobile ? 0 : 20,
          opacity: visible ? 1 : 0,
          transition: "opacity 0.25s ease",
        }}
      >
        {/* Card */}
        <div
          style={{
            width: "100%",
            maxWidth: 680,
            maxHeight: isMobile ? "100dvh" : "90vh",
            height: isMobile ? "100dvh" : "auto",
            background: "#fefce8",
            borderRadius: isMobile ? 0 : 18,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            boxShadow: "0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,200,80,0.1)",
            transform: visible ? "translateY(0) scale(1)" : "translateY(24px) scale(0.97)",
            transition: "transform 0.28s cubic-bezier(0.22,1,0.36,1), opacity 0.25s ease",
          }}
        >
          {/* ── HEADER ── */}
          <div
            style={{
              background: "linear-gradient(135deg,#1c1008 0%,#3b1f0a 50%,#78350f 100%)",
              padding: isMobile ? "22px 18px 20px" : "30px 36px 26px",
              position: "relative",
              overflow: "hidden",
              flexShrink: 0,
            }}
          >
            {/* grid texture */}
            <div
              aria-hidden
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage:
                  "linear-gradient(rgba(255,220,100,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,220,100,0.04) 1px,transparent 1px)",
                backgroundSize: "28px 28px",
                maskImage: "linear-gradient(to bottom,transparent,rgba(0,0,0,0.5) 40%,transparent)",
                WebkitMaskImage: "linear-gradient(to bottom,transparent,rgba(0,0,0,0.5) 40%,transparent)",
              }}
            />
            {/* warm glow */}
            <div
              aria-hidden
              style={{
                position: "absolute",
                top: -50,
                right: -50,
                width: 240,
                height: 240,
                borderRadius: "50%",
                background: "radial-gradient(circle,rgba(217,119,6,0.28),transparent 70%)",
                pointerEvents: "none",
              }}
            />

            {/* Close */}
            <button
              onClick={close}
              style={{
                position: "absolute",
                top: 14,
                right: 14,
                width: 28,
                height: 28,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "rgba(255,255,255,0.65)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                zIndex: 2,
              }}
            >×</button>

            <div style={{ position: "relative", zIndex: 1 }}>
              {/* tags */}
              <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
                {[["ML / Clustering", "#fbbf24"], ["Retail Analytics", "#34d399"], ["Business Strategy", "#f9a8d4"]].map(([lbl, clr]) => (
                  <span
                    key={lbl}
                    style={{
                      fontSize: 9,
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: clr,
                      background: `${clr}15`,
                      border: `1px solid ${clr}40`,
                      padding: "3px 8px",
                      borderRadius: 4,
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    {lbl}
                  </span>
                ))}
              </div>

              <h2
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontWeight: 900,
                  fontSize: isMobile ? 20 : 25,
                  color: "#fff",
                  margin: 0,
                  lineHeight: 1.2,
                  letterSpacing: "-0.01em",
                }}
              >
                Hybrid Retail Customer
                <br />
                <span style={{ color: "#fcd34d" }}>Segmentation & Strategy</span>
              </h2>

              <p
                style={{
                  color: "rgba(255,255,255,0.5)",
                  marginTop: 10,
                  fontSize: 13,
                  lineHeight: 1.6,
                  maxWidth: 480,
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                End-to-end ML pipeline combining K-Means, GMM, and Self-Organizing Maps to
                build 7 actionable retail customer personas with targeted marketing strategies.
              </p>

              {/* Stats */}
             
            </div>
          </div>

          {/* ── SCROLLABLE BODY ── */}
          <div
            style={{
              overflowY: "auto",
              flex: 1,
              padding: p,
              display: "flex",
              flexDirection: "column",
              gap: 30,
              fontFamily: "'DM Sans', sans-serif",
            }}
          >

            {/* PROBLEM */}
            <section>
              <SectionLabel color={ACCENT}>Problem Statement</SectionLabel>
              <p style={{ fontSize: 13, lineHeight: 1.75, color: "#44403c", margin: 0 }}>
                Retail businesses generate massive volumes of customer data yet rarely move beyond basic
                RFM scoring. Generic campaigns waste budget and high-value segments go undetected.
                This project builds an automated, multi-algorithm segmentation system that translates
                raw transaction data into <strong style={{ color: "#1c1008" }}>7 actionable customer personas</strong> — each with a specific
                marketing strategy attached.
              </p>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,#e7e5e4,transparent)" }} />

            {/* METHODOLOGY */}
            <section>
              <SectionLabel color={ACCENT}>Methodology</SectionLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 4 }}>
                <PipelineStep n="1" title="Data Preprocessing"
                  desc="Feature selection (behavioral + product preference), StandardScaler normalization, and DBSCAN used as a noise filter to isolate outliers before clustering." />
                <PipelineStep n="2" title="Multi-Perspective Clustering"
                  desc="K-Means (baseline), Gaussian Mixture Models (probabilistic soft boundaries), and Self-Organizing Maps (topology-preserving 2D grid) run in parallel." />
                <PipelineStep n="3" title="Visual Validation"
                  desc="PCA, t-SNE, and UMAP projections used as quality gates — segments that fail to show separation in 2D are re-examined or merged." />
                <PipelineStep n="4" title="Cluster Profiling"
                  desc="Standardized feature means computed per cluster; interpreted against retail domain knowledge to produce named, business-ready personas." />
                <PipelineStep n="5" title="Strategy Mapping"
                  desc="Each persona linked to a named strategic focus — creating a direct handoff from data science to marketing brief." />
              </div>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,#e7e5e4,transparent)" }} />

            {/* VISUAL VALIDATION */}
            <section>
              <SectionLabel color={ACCENT}>Visual Validation</SectionLabel>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
                <ValidationCard icon="📐" title="PCA" desc="Global variance structure — confirms distinct regions in principal component space." />
                <ValidationCard icon="🔬" title="t-SNE" desc="Local neighbourhood cohesion — tight intra-cluster groupings and clean separation." />
                <ValidationCard icon="🗺️" title="UMAP" desc="Balances local + global structure — validates smooth ordering along the spend dimension." />
              </div>
              <Screenshot src="/screenshots/umap_clusters.png" label="umap_clusters.png" height={180} />
              <p style={{ fontSize: 12, color: "#a8a29e", marginTop: 8, lineHeight: 1.6 }}>
                All three projections showed consistent, well-separated clusters — validating the 7-segment solution.
              </p>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,#e7e5e4,transparent)" }} />

            {/* SEGMENTS */}
            <section>
              <SectionLabel color={ACCENT}>Final Customer Segments</SectionLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}>
                {SEGMENTS.map((s, i) => (
                  <SegmentRow
                    key={i}
                    n={i}
                    name={s.name}
                    signature={s.signature}
                    focus={s.focus}
                    meta={SEGMENT_META[i]}
                    delay={i * 60}
                  />
                ))}
              </div>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,#e7e5e4,transparent)" }} />

            {/* BUSINESS IMPACT */}
            <section>
              <SectionLabel color={ACCENT}>Business Impact</SectionLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  ["🎯", "Targeted campaigns", "Channel-specific messaging matched to behavioural profile — reducing irrelevant impressions."],
                  ["📈", "LTV optimisation", "VIP and Premium segments identified for proactive retention before churn signals appear."],
                  ["🔄", "Upsell precision", "Mid-Income Home Buyers and Premium Frequent Shoppers flagged as highest cross-sell potential."],
                  ["📱", "Channel personalisation", "Offline Families and Digital Spenders require entirely different channel strategies — made explicit."],
                  ["🏆", "Loyalty tier architecture", "7 clusters map cleanly onto a 3-tier loyalty programme with clear upgrade paths."],
                ].map(([icon, title, desc]) => (
                  <div
                    key={title}
                    style={{
                      display: "flex",
                      gap: 10,
                      alignItems: "flex-start",
                      padding: "10px 12px",
                      borderRadius: 8,
                      background: "#fffbf5",
                      border: "1px solid #fde68a",
                    }}
                  >
                    <span style={{ fontSize: 15, flexShrink: 0, marginTop: 1 }}>{icon}</span>
                    <div>
                      <span style={{ fontSize: 13, fontWeight: 700, color: "#1c1008" }}>{title}</span>
                      <span style={{ fontSize: 12, color: "#78716c" }}> — {desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,#e7e5e4,transparent)" }} />

            {/* TECH STACK */}
            <section>
              <SectionLabel color={ACCENT}>Tech Stack</SectionLabel>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 4 }}>
                {["Python","Pandas","NumPy","Scikit-learn","MiniSom","DBSCAN","Seaborn","Matplotlib","UMAP"].map(t => (
                  <TechPill key={t} name={t} />
                ))}
              </div>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,#e7e5e4,transparent)" }} />

            {/* KEY LEARNINGS */}
            <section>
              <SectionLabel color={ACCENT}>Key Learnings</SectionLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {[
                  "Using DBSCAN as a noise filter (not primary clusterer) prevents outliers from distorting K-Means centroids.",
                  "Agreement across deterministic, probabilistic, and topological methods is itself a validation signal.",
                  "t-SNE and UMAP served as genuine quality gates — not just visualisation candy.",
                  "The business translation layer took as long as the clustering — and created most of the value.",
                ].map((text, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <span style={{ color: "#d97706", fontWeight: 700, fontSize: 13, flexShrink: 0, marginTop: 1, fontFamily: "'JetBrains Mono', monospace" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span style={{ fontSize: 13, color: "#44403c", lineHeight: 1.6 }}>{text}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* CTA */}
            <div
              style={{
                background: "linear-gradient(135deg,#1c1008,#3b1f0a)",
                borderRadius: 12,
                padding: "16px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", fontFamily: "'Playfair Display', serif" }}>
                  View Source Code
                </div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.38)", marginTop: 2, fontFamily: "'DM Sans', sans-serif" }}>
                  5 notebooks · full pipeline · strategy layer
                </div>
              </div>
              <a
                href="#"
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#1c1008",
                  background: "linear-gradient(135deg,#fbbf24,#f59e0b)",
                  border: "none",
                  borderRadius: 8,
                  padding: "9px 18px",
                  cursor: "pointer",
                  textDecoration: "none",
                  fontFamily: "'JetBrains Mono', monospace",
                  boxShadow: "0 4px 14px rgba(251,191,36,0.4)",
                  display: "inline-block",
                  letterSpacing: "0.03em",
                }}
              >
                GitHub →
              </a>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
