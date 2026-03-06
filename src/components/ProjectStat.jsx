import React from "react";

const STATS = [
  {
    count: 1,                          // ← change this number
    label: "GenAI\nProjects",          // ← change label
    color: "#4ade80",                  // ← change number color
    image: "gen-ai.png",                         // ← paste your PNG path e.g. "/icons/genai.png"
    alt:   "GenAI icon",
  },
  {
    count: 1,
    label: "Power BI\nProject",
    color: "#60a5fa",
    image: "pow-b.png",                         // ← paste your PNG path
    alt:   "Deep Learning icon",
  },
  {
    count: 2,
    label: "Machine Learning\nProjects",
    color: "#f59e0b",
    image: "pyt-b.png",                         // ← paste your PNG path
    alt:   "Machine Learning icon",
  },
];
// ─────────────────────────────────────────────────────

export default function ProjectStat() {
  return (
    <section style={{
      padding: "40px 24px",
      background: "#0c0e14",
      borderTop: "1px solid rgba(255,255,255,0.04)",
      borderBottom: "1px solid rgba(255,255,255,0.04)",
    }}>
      <style>{`
        .ps-grid {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0;
          flex-wrap: wrap;
        }
        .ps-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 14px 40px;
          cursor: default;
          transition: transform 0.3s ease;
          flex-shrink: 0;
        }
        .ps-item:hover { transform: translateY(-3px); }

        .ps-icon-box {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: rgba(255,255,255,0.04);
          border: 1px dashed rgba(255,255,255,0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          overflow: hidden;
        }
        .ps-icon-box img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        .ps-icon-placeholder {
          font-size: 9px;
          color: rgba(255,255,255,0.18);
          font-family: 'JetBrains Mono', monospace;
          letter-spacing: 0.05em;
          text-align: center;
          line-height: 1.4;
          padding: 4px;
        }

        .ps-count {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 44px;
          line-height: 1;
          letter-spacing: -0.04em;
        }
        .ps-label {
          font-family: 'Epilogue', sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: #64748b;
          line-height: 1.45;
          white-space: pre-line;
          margin-top: 4px;
        }
        .ps-divider {
          width: 1px;
          height: 52px;
          background: rgba(255,255,255,0.07);
          flex-shrink: 0;
        }

        @media (max-width: 600px) {
          .ps-item { padding: 12px 20px; }
          .ps-count { font-size: 34px !important; }
          .ps-divider { display: none; }
        }
      `}</style>

      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div className="ps-grid">
          {STATS.map((s, i) => (
  <React.Fragment key={s.label}>
    <div className="ps-item">

      {/* Icon box */}
      <div className="ps-icon-box">
        {s.image ? (
          <img src={s.image} alt={s.alt} />
        ) : (
          <span className="ps-icon-placeholder">add<br/>icon</span>
        )}
      </div>

      {/* Count + label */}
      <div>
        <div className="ps-count" style={{ color: s.color }}>
          {s.count}
        </div>
        <div className="ps-label">{s.label}</div>
      </div>

    </div>

    {i < STATS.length - 1 && (
      <div className="ps-divider" />
    )}
  </React.Fragment>
))}
        </div>
      </div>
    </section>
  );
}