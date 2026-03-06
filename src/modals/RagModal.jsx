import { useState, useEffect, useRef } from "react";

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

function SectionLabel({ children, color = "#059669" }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
      <span style={{ width: 3, height: 14, borderRadius: 2, background: color, display: "inline-block", flexShrink: 0 }} />
      <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color, fontFamily: "monospace" }}>
        {children}
      </span>
    </div>
  );
}

function PipelineStep({ icon, title, sub, accent, isLast }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, position: "relative" }}>
      <div style={{
        width: 44, height: 44, borderRadius: 12,
        background: `${accent}12`, border: `1px solid ${accent}30`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 18, marginBottom: 6, flexShrink: 0,
      }}>{icon}</div>
      <div style={{ fontSize: 10, fontWeight: 700, color: "#1a2e1a", textAlign: "center", lineHeight: 1.3 }}>{title}</div>
      {sub && <div style={{ fontSize: 9, color: "#6b7a6b", textAlign: "center", marginTop: 2, fontFamily: "monospace" }}>{sub}</div>}
      {!isLast && (
        <div style={{ position: "absolute", right: -10, top: 13, fontSize: 14, color: `${accent}70`, fontWeight: 700 }}>›</div>
      )}
    </div>
  );
}

function HighlightRow({ icon, title, desc, accent }) {
  return (
    <div style={{
      display: "flex", gap: 10, alignItems: "flex-start",
      padding: "10px 12px", borderRadius: 8,
      background: `${accent}06`, border: `1px solid ${accent}18`,
    }}>
      <span style={{ fontSize: 15, flexShrink: 0, marginTop: 1 }}>{icon}</span>
      <div>
        <span style={{ fontSize: 13, fontWeight: 700, color: "#1a2e1a" }}>{title}</span>
        <span style={{ fontSize: 12, color: "#6b7a6b" }}> — {desc}</span>
      </div>
    </div>
  );
}

function TechPill({ name, accent }) {
  return (
    <span style={{
      fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 20,
      background: `${accent}10`, border: `1px solid ${accent}28`, color: accent,
      fontFamily: "monospace", whiteSpace: "nowrap", letterSpacing: "0.03em",
    }}>{name}</span>
  );
}

const ACCENT = "#059669";
const ACCENT2 = "#0891b2";
const ACCENT3 = "#7c3aed";

const PIPELINE = [
  { icon: "📄", title: "HTML Manual", sub: "Source doc" },
  { icon: "📥", title: "Text Loader", sub: "Parse & ingest" },
  { icon: "✂️", title: "Text Splitter", sub: "Chunk segments" },
  { icon: "🔢", title: "Embeddings", sub: "MiniLM-L6-v2" },
  { icon: "🗄️", title: "FAISS Store", sub: "Vector DB" },
  { icon: "🔍", title: "Retriever", sub: "Semantic search" },
  { icon: "🤖", title: "LLM (Flan-T5)", sub: "Generator" },
  { icon: "💬", title: "Answer", sub: "Grounded output" },
];

export default function RAGModal({ closeModal }) {
  const { isMobile } = useBreakpoint();
  const [visible, setVisible] = useState(false);
  const overlayRef = useRef(null);
  const p = isMobile ? "16px 14px" : "26px 32px";

  useEffect(() => { requestAnimationFrame(() => setVisible(true)); }, []);
  const close = () => { setVisible(false); setTimeout(() => closeModal?.(), 260); };
  const handleOverlayClick = (e) => { if (e.target === overlayRef.current) close(); };

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=JetBrains+Mono:wght@400;600;700&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />

      {/* Overlay */}
      <div ref={overlayRef} onClick={handleOverlayClick} style={{
        position: "fixed", inset: 0,
        background: "rgba(2,10,6,0.8)",
        backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 9999, padding: isMobile ? 0 : 20,
        opacity: visible ? 1 : 0, transition: "opacity 0.25s ease",
      }}>

        {/* Card */}
        <div style={{
          width: "100%", maxWidth: 680,
          maxHeight: isMobile ? "100dvh" : "90vh",
          height: isMobile ? "100dvh" : "auto",
          background: "#f0fdf4",
          borderRadius: isMobile ? 0 : 18,
          overflow: "hidden", display: "flex", flexDirection: "column",
          boxShadow: "0 32px 80px rgba(0,0,0,0.45), 0 0 0 1px rgba(5,150,105,0.15)",
          transform: visible ? "translateY(0) scale(1)" : "translateY(24px) scale(0.97)",
          transition: "transform 0.28s cubic-bezier(0.22,1,0.36,1)",
        }}>

          {/* ── HEADER ── */}
          <div style={{
            background: "linear-gradient(135deg,#022c22 0%,#064e3b 55%,#065f46 100%)",
            padding: isMobile ? "22px 18px 20px" : "28px 32px 24px",
            position: "relative", overflow: "hidden", flexShrink: 0,
          }}>
            {/* grid texture */}
            <div aria-hidden style={{
              position: "absolute", inset: 0,
              backgroundImage: "linear-gradient(rgba(52,211,153,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(52,211,153,0.05) 1px,transparent 1px)",
              backgroundSize: "28px 28px",
              maskImage: "linear-gradient(to bottom,transparent,rgba(0,0,0,0.5) 40%,transparent)",
              WebkitMaskImage: "linear-gradient(to bottom,transparent,rgba(0,0,0,0.5) 40%,transparent)",
            }} />
            {/* glows */}
            <div aria-hidden style={{ position: "absolute", top: -50, right: -40, width: 240, height: 240, borderRadius: "50%", background: "radial-gradient(circle,rgba(52,211,153,0.2),transparent 70%)", pointerEvents: "none" }} />
            <div aria-hidden style={{ position: "absolute", bottom: -40, left: -20, width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle,rgba(8,145,178,0.14),transparent 70%)", pointerEvents: "none" }} />

            {/* Close */}
            <button onClick={close} style={{
              position: "absolute", top: 14, right: 14,
              width: 28, height: 28, borderRadius: "50%",
              background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.6)", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, zIndex: 2,
            }}>×</button>

            <div style={{ position: "relative", zIndex: 1 }}>
              {/* tags */}
              <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
                {[["NLP · RAG", "#34d399"], ["Open-Source LLM", "#67e8f9"], ["Trustworthy AI", "#a78bfa"]].map(([lbl, clr]) => (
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
                RAG Car Manual
                <br /><span style={{ color: "#6ee7b7" }}>Question-Answering Assistant</span>
              </h2>

              <p style={{
                color: "rgba(255,255,255,0.5)", marginTop: 9, fontSize: 13, lineHeight: 1.6,
                maxWidth: 460, fontFamily: "'DM Sans', sans-serif",
              }}>
                Fully open-source Retrieval-Augmented Generation system for document-grounded
                Q&A over automotive manuals — zero hallucination, fully local, no proprietary APIs.
              </p>

              {/* stats */}
            
            </div>
          </div>

          {/* ── BODY ── */}
          <div style={{
            overflowY: "auto", flex: 1, padding: p,
            display: "flex", flexDirection: "column", gap: 28,
            fontFamily: "'DM Sans', sans-serif",
            background: "#f0fdf4",
          }}>

            {/* MOTIVATION */}
            <section>
              <SectionLabel color={ACCENT}>Motivation</SectionLabel>
              <p style={{ fontSize: 13, lineHeight: 1.75, color: "#374151", margin: "0 0 10px" }}>
                Large Language Models often <strong style={{ color: "#1a2e1a" }}>hallucinate</strong> when answering factual questions — making them unreliable for safety-critical domains like automotive documentation. RAG mitigates this by grounding model outputs in retrieved external knowledge.
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {[["🔍","Document-grounded reasoning"],["🧠","Semantic retrieval"],["🛡️","Trustworthy AI outputs"],["🔓","Open-source stack"]].map(([icon, lbl]) => (
                  <div key={lbl} style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 10px", borderRadius: 8, background: `${ACCENT}08`, border: `1px solid ${ACCENT}20` }}>
                    <span style={{ fontSize: 12 }}>{icon}</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: "#374151", fontFamily: "monospace" }}>{lbl}</span>
                  </div>
                ))}
              </div>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,rgba(5,150,105,0.2),transparent)" }} />

            {/* PIPELINE */}
            <section>
              <SectionLabel color={ACCENT}>RAG Pipeline Architecture</SectionLabel>
              {/* Row 1: first 4 steps */}
              <div style={{ background: "#e8faf2", border: "1px solid rgba(5,150,105,0.15)", borderRadius: 12, padding: "16px 12px 12px", marginBottom: 8 }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 4, position: "relative" }}>
                  {PIPELINE.slice(0, 4).map((step, i) => (
                    <PipelineStep key={step.title} {...step} accent={ACCENT} isLast={i === 3} />
                  ))}
                </div>
                {/* connector arrow between rows */}
                <div style={{ textAlign: "right", fontSize: 12, color: `${ACCENT}60`, margin: "6px 0 2px", paddingRight: 8 }}>↓</div>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 4, position: "relative", flexDirection: "row-reverse" }}>
                  {PIPELINE.slice(4).reverse().map((step, i) => (
                    <PipelineStep key={step.title} {...step} accent={ACCENT2} isLast={i === 3} />
                  ))}
                </div>
              </div>
              <p style={{ fontSize: 12, color: "#6b7a6b", marginTop: 6, lineHeight: 1.6 }}>
                All embeddings and generation run fully locally — no external API calls, no data sent to the cloud.
              </p>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,rgba(5,150,105,0.2),transparent)" }} />

            {/* SYSTEM OUTPUT */}
            <section>
              <SectionLabel color={ACCENT}>System Output Example</SectionLabel>
              <div style={{
                background: "#022c22", borderRadius: 10, padding: "14px 16px",
                border: "1px solid rgba(52,211,153,0.2)", marginBottom: 10,
              }}>
                <div style={{ fontSize: 10, color: "#34d399", fontFamily: "monospace", fontWeight: 600, letterSpacing: "0.1em", marginBottom: 8, opacity: 0.7 }}>
                  SYSTEM OUTPUT
                </div>
                <div style={{ fontFamily: "monospace", fontSize: 13, color: "#6ee7b7", lineHeight: 1.6 }}>
                  "Please consult an MG Authorised Repairer as soon as possible."
                </div>
              </div>
              <p style={{ fontSize: 12.5, color: "#374151", lineHeight: 1.7, margin: 0 }}>
                The system retrieves the most relevant manual section and generates a <strong style={{ color: "#1a2e1a" }}>conservative, document-grounded response</strong> — avoiding speculation or external knowledge not present in the source material. This demonstrates trustworthy AI in a safety-critical domain.
              </p>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,rgba(5,150,105,0.2),transparent)" }} />

            {/* KEY HIGHLIGHTS */}
            <section>
              <SectionLabel color={ACCENT}>Key Highlights</SectionLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <HighlightRow accent={ACCENT} icon="🚫" title="Zero hallucination" desc="Responses strictly grounded in retrieved documentation — no invented facts." />
                <HighlightRow accent={ACCENT2} icon="🔓" title="Fully open-source" desc="No proprietary APIs — HuggingFace Transformers + FAISS + LangChain only." />
                <HighlightRow accent={ACCENT3} icon="🏗️" title="Modular architecture" desc="Custom exception hierarchy, centralized logging, and virtual env isolation." />
                <HighlightRow accent={ACCENT} icon="🔢" title="Semantic embeddings" desc="MiniLM-L6-v2 encodes chunks — FAISS enables fast approximate nearest-neighbour search." />
                <HighlightRow accent={ACCENT2} icon="⚗️" title="Research prototype" desc="Emphasizes modularity, robustness, reproducibility, and explainability." />
              </div>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,rgba(5,150,105,0.2),transparent)" }} />

            {/* MODELS */}
            <section>
              <SectionLabel color={ACCENT}>Models Used</SectionLabel>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {[
                  { label: "Embeddings", model: "all-MiniLM-L6-v2", icon: "🔢", accent: ACCENT },
                  { label: "Generator", model: "google/flan-t5-base", icon: "🤖", accent: ACCENT2 },
                  { label: "Vector Search", model: "FAISS (local)", icon: "🗄️", accent: ACCENT3 },
                ].map(({ label, model, icon, accent }) => (
                  <div key={label} style={{
                    flex: 1, minWidth: 150,
                    background: `${accent}08`, border: `1px solid ${accent}22`,
                    borderRadius: 10, padding: "12px 14px",
                  }}>
                    <div style={{ fontSize: 18, marginBottom: 6 }}>{icon}</div>
                    <div style={{ fontSize: 9, fontWeight: 700, color: accent, fontFamily: "monospace", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 3 }}>{label}</div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "#1a2e1a", fontFamily: "monospace" }}>{model}</div>
                  </div>
                ))}
              </div>
            </section>

            <div style={{ height: 1, background: "linear-gradient(90deg,rgba(5,150,105,0.2),transparent)" }} />

            {/* TECH STACK */}
            <section>
              <SectionLabel color={ACCENT}>Tech Stack</SectionLabel>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 4 }}>
                {[
                  ["Python 3.10+", ACCENT], ["LangChain", ACCENT], ["HuggingFace Transformers", ACCENT2],
                  ["Sentence-Transformers", ACCENT2], ["FAISS", ACCENT3], ["Flan-T5", ACCENT2],
                  ["MiniLM-L6-v2", ACCENT],
                ].map(([name, clr]) => (
                  <TechPill key={name} name={name} accent={clr} />
                ))}
              </div>
            </section>

            {/* CTA */}
            <div style={{
              background: "linear-gradient(135deg,#022c22,#064e3b)",
              borderRadius: 12, padding: "16px 20px",
              display: "flex", alignItems: "center", justifyContent: "space-between",
              flexWrap: "wrap", gap: 12,
              border: "1px solid rgba(52,211,153,0.18)",
            }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", fontFamily: "'Syne', serif" }}>View Source Code</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.38)", marginTop: 2 }}>RAG pipeline · FAISS · LangChain · Flan-T5</div>
              </div>
              <a href="#" style={{
                fontSize: 12, fontWeight: 700, color: "#022c22",
                background: "linear-gradient(135deg,#34d399,#059669)",
                border: "none", borderRadius: 8, padding: "9px 18px",
                cursor: "pointer", textDecoration: "none",
                fontFamily: "monospace", letterSpacing: "0.04em",
                boxShadow: "0 4px 14px rgba(52,211,153,0.4)", display: "inline-block",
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

// ── Demo wrapper ─────────────────────────────────────────────────────────────
export function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(ellipse at 50% 20%,#022c22 0%,#07090f 60%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
      <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 11, fontFamily: "monospace", letterSpacing: "0.12em", textTransform: "uppercase" }}>Portfolio Preview</p>
      <button onClick={() => setOpen(true)} style={{
        padding: "13px 30px", background: "linear-gradient(135deg,#34d399,#059669)",
        color: "#022c22", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 700,
        cursor: "pointer", fontFamily: "monospace",
        boxShadow: "0 4px 20px rgba(52,211,153,0.35)", letterSpacing: "0.04em",
      }}>
        Open Case Study Modal
      </button>
      {open && <RAGModal closeModal={() => setOpen(false)} />}
    </div>
  );
}