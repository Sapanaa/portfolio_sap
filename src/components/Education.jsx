
import { EDUCATION } from "../data/data";

export default function Education() {
  return (
    <section
      id="education"
      style={{
        padding: "88px 40px",
        background: "#07090f",
        position: "relative",
      }}
    >
      <style>{`
        .edu-timeline {
          position: relative;
          display: flex;
          flex-direction: column;
        }
        .edu-timeline::before {
          content: '';
          position: absolute;
          left: 19px;
          top: 14px;
          bottom: 14px;
          width: 1px;
          background: linear-gradient(to bottom, #6366f1, rgba(99,102,241,0.12), transparent);
        }
        .edu-card {
          display: flex;
          gap: 24px;
          padding: 24px 0 32px;
          position: relative;
        }
        .edu-dot {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 2px solid #6366f1;
          background: #07090f;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          z-index: 1;
          margin-top: 3px;
          transition: all .3s;
        }
        .edu-card:hover .edu-dot {
          background: rgba(99,102,241,0.12);
          box-shadow: 0 0 18px rgba(99,102,241,0.4);
        }
        .edu-box {
          flex: 1;
          padding: 22px 26px;
          border-radius: 14px;
          background: #0c0f1a;
          border: 1px solid rgba(255,255,255,0.06);
          transition: border-color .3s, background .3s, transform .3s;
          max-width: 720px;
        }
        .edu-card:hover .edu-box {
          border-color: rgba(99,102,241,0.3);
          background: #0f1220;
          transform: translateX(5px);
        }
        .edu-bullet {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          font-family: 'Epilogue', sans-serif;
          font-size: 13px;
          color: #475569;
          line-height: 1.7;
          margin-bottom: 7px;
        }
        .edu-bullet::before {
          content: '▸';
          color: #6366f1;
          font-size: 10px;
          flex-shrink: 0;
          margin-top: 4px;
        }
        .edu-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.06em;
          padding: 3px 10px;
          border-radius: 4px;
          background: rgba(99,102,241,0.08);
          border: 1px solid rgba(99,102,241,0.2);
          color: #818cf8;
        }
        @media (max-width: 640px) {
          section[id="education"] { padding: 72px 20px !important; }
          .edu-timeline::before { left: 14px; }
          .edu-dot { width: 28px; height: 28px; font-size: 12px; }
          .edu-card { gap: 14px; padding: 18px 0 24px; }
          .edu-box { padding: 16px 16px; }
        }
      `}</style>

      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* Heading */}
        <div className="" style={{ marginBottom: 52 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <div style={{ width: 28, height: 1.5, borderRadius: 2, background: "#6366f1" }} />
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "#6366f1" }}>
              Background
            </span>
          </div>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(28px,5vw,46px)", color: "#f1f5f9", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
            Education &{" "}
            <span style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Qualifications
            </span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="edu-timeline">
          {EDUCATION.map((edu, i) => (
            <div key={i} className="edu-card">

              {/* Dot */}
              <div className="edu-dot">
                <span style={{ fontSize: 15 }}>{edu.icon}</span>
              </div>

              {/* Card */}
              <div className="edu-box">

                {/* Top: title + grade badge */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 6 }}>
                  <div>
                    <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 16, color: "#e2e8f0", letterSpacing: "-0.01em", lineHeight: 1.3, marginBottom: 4 }}>
                      {edu.degree}
                    </h3>
                    <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "#6366f1", fontWeight: 600, letterSpacing: "0.08em", margin: 0 }}>
                      {edu.major}
                    </p>
                  </div>
                
                </div>

                {/* Meta row */}
                <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 10, padding: "10px 0 14px", borderBottom: "1px solid rgba(255,255,255,0.05)", marginBottom: 14 }}>
                  <span style={{ fontFamily: "'Epilogue',sans-serif", fontSize: 13, color: "#64748b" }}>🏛 {edu.institution}</span>
                  <span style={{ color: "#1e293b", fontSize: 10 }}>·</span>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "#334155" }}>📍 {edu.location}</span>
                  <span style={{ color: "#1e293b", fontSize: 10 }}>·</span>
                  <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "#475569" }}>📅 {edu.period}</span>
                  {edu.status === "ongoing" && (
                    <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#34d399", padding: "2px 8px", borderRadius: 4, background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.25)" }}>
                      Ongoing
                    </span>
                  )}
                </div>

                {/* Highlights */}
                <div style={{ marginBottom: 16 }}>
                  {edu.highlights.map((h, j) => (
                    <div key={j} className="edu-bullet">{h}</div>
                  ))}
                </div>

                {/* Tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {edu.tags.map(t => <span key={t} className="edu-tag">{t}</span>)}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}