import { useState, useEffect, useRef } from "react";

// ── Minimal hook shims so the file runs standalone ──────────────────────────
function useBreakpoint() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  useEffect(() => {
    const fn = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return { isMobile };
}

// ── Tiny section label ───────────────────────────────────────────────────────
function SectionLabel({ children, color = "#3b82f6" }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 10,
      }}
    >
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
          letterSpacing: "0.13em",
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

// ── Placeholder image (replaces missing screenshots gracefully) ──────────────
function Screenshot({ src, label, height = 180 }) {
  const [failed, setFailed] = useState(false);
  return failed || !src ? (
    <div
      style={{
        width: "100%",
        height,
        borderRadius: 10,
        background: "linear-gradient(135deg,#0f172a 0%,#1e293b 100%)",
        border: "1px solid rgba(255,255,255,0.07)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        color: "rgba(255,255,255,0.25)",
        fontSize: 12,
        fontFamily: "'JetBrains Mono', monospace",
        marginTop: 8,
      }}
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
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

// ── Tech pill ────────────────────────────────────────────────────────────────
const TECH_COLORS = {
  Python:           { bg: "#fef9c3", border: "#fde047", color: "#713f12" },
  "Scikit-learn":   { bg: "#f0fdf4", border: "#86efac", color: "#14532d" },
  MLflow:           { bg: "#fff7ed", border: "#fdba74", color: "#7c2d12" },
  FastAPI:          { bg: "#ecfdf5", border: "#6ee7b7", color: "#065f46" },
  Docker:           { bg: "#eff6ff", border: "#93c5fd", color: "#1e3a8a" },
  "GitHub Actions": { bg: "#faf5ff", border: "#c4b5fd", color: "#4c1d95" },
  "AWS ECR":        { bg: "#fff1f2", border: "#fda4af", color: "#881337" },
  "AWS EC2":        { bg: "#fff1f2", border: "#fda4af", color: "#881337" },
  MongoDB:          { bg: "#f0fdf4", border: "#86efac", color: "#14532d" },
};
function TechPill({ name }) {
  const c = TECH_COLORS[name] || { bg: "#f8fafc", border: "#cbd5e1", color: "#334155" };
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
        letterSpacing: "0.03em",
        whiteSpace: "nowrap",
      }}
    >
      {name}
    </span>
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
          background: "linear-gradient(135deg,#1d4ed8,#3b82f6)",
          color: "#fff",
          fontSize: 11,
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          marginTop: 2,
          fontFamily: "'JetBrains Mono', monospace",
          boxShadow: "0 2px 8px rgba(59,130,246,0.35)",
        }}
      >
        {n}
      </div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#1e293b", lineHeight: 1.3 }}>{title}</div>
        <div style={{ fontSize: 12, color: "#64748b", marginTop: 2, lineHeight: 1.5 }}>{desc}</div>
      </div>
    </div>
  );
}

// ── Stat card ────────────────────────────────────────────────────────────────
function StatCard({ value, label }) {
  return (
    <div
      style={{
        flex: 1,
        minWidth: 70,
        background: "linear-gradient(135deg,#eff6ff,#dbeafe)",
        border: "1px solid #bfdbfe",
        borderRadius: 10,
        padding: "10px 14px",
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: 20, fontWeight: 900, color: "#1d4ed8", lineHeight: 1, fontFamily: "'Syne', sans-serif" }}>
        {value}
      </div>
      <div style={{ fontSize: 10, color: "#3b82f6", marginTop: 3, fontWeight: 600, letterSpacing: "0.06em" }}>
        {label}
      </div>
    </div>
  );
}

// ── Main Modal ───────────────────────────────────────────────────────────────
export default function NetworkModal({ closeModal }) {
  const { isMobile } = useBreakpoint();
  const [visible, setVisible] = useState(false);
  const overlayRef = useRef(null);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
  }, []);

  const close = () => {
    setVisible(false);
    setTimeout(() => closeModal?.(), 260);
  };

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) close();
  };

  const ACCENT = "#1d4ed8";
  const p = isMobile ? "18px 16px" : "28px 36px";

  return (
    <>
      {/* Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=JetBrains+Mono:wght@400;600;700&family=DM+Sans:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      {/* Overlay */}
      <div
        ref={overlayRef}
        onClick={handleOverlayClick}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(2,6,23,0.75)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 9999,
          padding: isMobile ? "0" : "20px",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.25s ease",
        }}
      >
        {/* Modal card */}
        <div
          style={{
            width: "100%",
            maxWidth: 680,
            maxHeight: isMobile ? "100dvh" : "90vh",
            height: isMobile ? "100dvh" : "auto",
            background: "#fffdf7",
            borderRadius: isMobile ? 0 : 18,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            boxShadow: "0 32px 80px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.06)",
            transform: visible ? "translateY(0) scale(1)" : "translateY(24px) scale(0.97)",
            transition: "transform 0.28s cubic-bezier(0.22,1,0.36,1), opacity 0.25s ease",
          }}
        >
          {/* ── HEADER ── */}
          <div
            style={{
              background: "linear-gradient(135deg,#0f172a 0%,#1e3a5f 55%,#1d4ed8 100%)",
              padding: isMobile ? "24px 20px 22px" : "30px 36px 26px",
              position: "relative",
              overflow: "hidden",
              flexShrink: 0,
            }}
          >
            {/* Decorative grid */}
            <div
              aria-hidden
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.04) 1px,transparent 1px)",
                backgroundSize: "32px 32px",
                maskImage: "linear-gradient(to bottom,transparent,rgba(0,0,0,0.6) 40%,transparent)",
                WebkitMaskImage: "linear-gradient(to bottom,transparent,rgba(0,0,0,0.6) 40%,transparent)",
              }}
            />
            {/* Glow blob */}
            <div
              aria-hidden
              style={{
                position: "absolute",
                top: -40,
                right: -40,
                width: 200,
                height: 200,
                borderRadius: "50%",
                background: "radial-gradient(circle,rgba(59,130,246,0.35),transparent 70%)",
                pointerEvents: "none",
              }}
            />

            {/* Close btn */}
            <button
              onClick={close}
              style={{
                position: "absolute",
                top: 16,
                right: 16,
                width: 30,
                height: 30,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "rgba(255,255,255,0.7)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                lineHeight: 1,
                transition: "background 0.15s",
                zIndex: 2,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.16)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
            >
              ×
            </button>

            {/* Tag */}
            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <span
                  style={{
                    fontSize: 9,
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "#60a5fa",
                    fontFamily: "'JetBrains Mono', monospace",
                    background: "rgba(96,165,250,0.12)",
                    border: "1px solid rgba(96,165,250,0.3)",
                    padding: "3px 8px",
                    borderRadius: 4,
                  }}
                >
                  MLOps
                </span>
                <span
                  style={{
                    fontSize: 9,
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "#34d399",
                    fontFamily: "'JetBrains Mono', monospace",
                    background: "rgba(52,211,153,0.1)",
                    border: "1px solid rgba(52,211,153,0.25)",
                    padding: "3px 8px",
                    borderRadius: 4,
                  }}
                >
                  Machine Learning
                </span>
              </div>

              <h2
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 900,
                  fontSize: isMobile ? 20 : 24,
                  color: "#fff",
                  margin: 0,
                  lineHeight: 1.2,
                  letterSpacing: "-0.02em",
                }}
              >
                Network Intrusion Detection
                <br />
                <span style={{ color: "#93c5fd" }}>ML Pipeline</span>
              </h2>

              <p
                style={{
                  color: "rgba(255,255,255,0.55)",
                  marginTop: 10,
                  fontSize: 13,
                  lineHeight: 1.6,
                  maxWidth: 480,
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                Production-style machine learning pipeline for detecting malicious network
                traffic. Includes experiment tracking, CI/CD automation, and cloud deployment.
              </p>

              {/* Stats row */}
          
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
              gap: 32,
              fontFamily: "'DM Sans', sans-serif",
            }}
          >

            {/* PROBLEM */}
            <section>
              <SectionLabel color={ACCENT}>Problem</SectionLabel>
              <p style={{ fontSize: 13, lineHeight: 1.75, color: "#475569", margin: 0 }}>
                Modern networks generate millions of traffic events daily. Manual inspection is
                too slow to catch threats in real time. This project delivers an automated ML
                pipeline that classifies network events as <strong style={{ color: "#1e293b" }}>malicious or benign</strong> with
                high precision — ready for production deployment.
              </p>
            </section>

            {/* DIVIDER */}
            <div style={{ height: 1, background: "linear-gradient(90deg,#e2e8f0,transparent)" }} />

            {/* ARCHITECTURE */}
            <section>
              <SectionLabel color={ACCENT}>System Architecture</SectionLabel>
              <Screenshot src="network/architecture.png" label="architecture.png" height={200} />
              <p style={{ fontSize: 12, color: "#94a3b8", marginTop: 8, lineHeight: 1.6 }}>
                End-to-end ML architecture — from raw data ingestion to cloud-hosted REST API.
              </p>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,#e2e8f0,transparent)" }} />

            {/* ML PIPELINE */}
            <section>
              <SectionLabel color={ACCENT}>ML Pipeline</SectionLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 4 }}>
                <PipelineStep n="1" title="Data Ingestion" desc="Pull raw network logs from MongoDB into the training workflow." />
                <PipelineStep n="2" title="Schema Validation & Drift Detection" desc="Enforce data contracts and flag distribution shifts before training." />
                <PipelineStep n="3" title="Feature Engineering" desc="Transform raw fields into meaningful numeric representations." />
                <PipelineStep n="4" title="Model Training" desc="Train classifiers with Scikit-learn; hyperparameters logged via MLflow." />
                <PipelineStep n="5" title="Evaluation & Model Selection" desc="Compare runs; promote the best model to the model registry." />
                <PipelineStep n="6" title="Artifact Serialization" desc="Serialize pipeline and model; push artifacts to cloud storage." />
              </div>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,#e2e8f0,transparent)" }} />

            {/* MLFLOW */}
            <section>
              <SectionLabel color={ACCENT}>Experiment Tracking — MLflow</SectionLabel>
              <Screenshot src="network/mlflow.png" label="mlflow.png" height={180} />
              <p style={{ fontSize: 12, color: "#94a3b8", marginTop: 8, lineHeight: 1.6 }}>
                MLflow tracks every training run: parameters, metrics, and artifacts — making
                experiments fully reproducible and comparable at a glance.
              </p>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,#e2e8f0,transparent)" }} />

            {/* CICD */}
            <section>
              <SectionLabel color={ACCENT}>CI/CD Deployment Pipeline</SectionLabel>
              <Screenshot src="network/CICD_pipeline.png" label="CICD_pipeline.png" height={180} />
              <p style={{ fontSize: 12, color: "#94a3b8", marginTop: 8, lineHeight: 1.6 }}>
                GitHub Actions automatically builds a Docker image on every push, publishes it
                to AWS ECR, and triggers deployment — zero-touch delivery.
              </p>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,#e2e8f0,transparent)" }} />

            {/* EC2 */}
            <section>
              <SectionLabel color={ACCENT}>Cloud Deployment — AWS EC2</SectionLabel>
              <Screenshot src="network/ec2_runner.png" label="ec2_runner.png" height={160} />
              <p style={{ fontSize: 12, color: "#94a3b8", marginTop: 8, lineHeight: 1.6 }}>
                A self-hosted GitHub Actions runner on EC2 executes CI/CD workflows and serves
                the FastAPI application — keeping infrastructure costs minimal.
              </p>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,#e2e8f0,transparent)" }} />

            {/* FASTAPI */}
            <section>
              <SectionLabel color={ACCENT}>Prediction API — FastAPI</SectionLabel>
              <Screenshot src="network/fastapi.png" label="fastapi.png" height={180} />
              <p style={{ fontSize: 12, color: "#94a3b8", marginTop: 8, lineHeight: 1.6 }}>
                FastAPI exposes <code style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, background: "#f1f5f9", padding: "1px 4px", borderRadius: 3 }}>POST /train</code> and{" "}
                <code style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, background: "#f1f5f9", padding: "1px 4px", borderRadius: 3 }}>POST /predict</code> endpoints
                with interactive Swagger docs — ready for integration or demo.
              </p>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,#e2e8f0,transparent)" }} />

            {/* TECH STACK */}
            <section>
              <SectionLabel color={ACCENT}>Tech Stack</SectionLabel>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 4 }}>
                {[
                  "Python", "Scikit-learn", "MLflow", "FastAPI",
                  "Docker", "GitHub Actions", "AWS ECR", "AWS EC2", "MongoDB",
                ].map((t) => (
                  <TechPill key={t} name={t} />
                ))}
              </div>
            </section>

            {/* FOOTER CTA */}
            <div
              style={{
                background: "linear-gradient(135deg,#0f172a,#1e3a5f)",
                borderRadius: 12,
                padding: "18px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#fff",
                    fontFamily: "'Syne', sans-serif",
                  }}
                >
                  View Source Code
                </div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>
                  Full pipeline + deployment configs
                </div>
              </div>
              <a
                href="#"
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#fff",
                  background: "linear-gradient(135deg,#1d4ed8,#3b82f6)",
                  border: "none",
                  borderRadius: 8,
                  padding: "9px 18px",
                  cursor: "pointer",
                  textDecoration: "none",
                  letterSpacing: "0.04em",
                  fontFamily: "'JetBrains Mono', monospace",
                  boxShadow: "0 4px 14px rgba(59,130,246,0.4)",
                  display: "inline-block",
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

// ── Demo wrapper (remove when integrating) ───────────────────────────────────
export function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <button
        onClick={() => setOpen(true)}
        style={{
          padding: "12px 28px",
          background: "linear-gradient(135deg,#1d4ed8,#3b82f6)",
          color: "#fff",
          border: "none",
          borderRadius: 10,
          fontSize: 14,
          fontWeight: 700,
          cursor: "pointer",
          fontFamily: "'JetBrains Mono', monospace",
          boxShadow: "0 4px 20px rgba(59,130,246,0.4)",
        }}
      >
        Open Case Study Modal
      </button>
      {open && <NetworkModal closeModal={() => setOpen(false)} />}
    </div>
  );
}