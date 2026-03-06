// ─────────────────────────────────────────────────────
//  EDIT HERE — add your certificates
//  For each cert, add the image path or leave image: ""
//  to show a placeholder card
// ─────────────────────────────────────────────────────
const CERTIFICATES = [
  {
    title: "ASSOCIATE DATA SCIENTIST",
    issuer: "Datacamp",
    date: "Dec 23, 2025",
    guid: "CB-48-617889",
    image: "certi/data_scientist.png",   // ← paste certificate image path e.g. "/certs/python.png"
  },
  {
    title: "AI ENGINEER FOR DATA SCIENTISTS ASSOCIATE",
    issuer: "Datacamp",
    date: "Dec 27, 2025",
    guid: "CB-82-617889",
    image: "certi/AI_eng_data.png",   // ← paste certificate image path
  },
  {
    title: "CCNA: SWITCHING, ROUTING AND WIRELESS ESSENTIALS",
    issuer: "Cisco",
    date: "Nov 2025",
    guid: "CB-33-000001",
    image: "certi/ccna.png",
  },
];
// ─────────────────────────────────────────────────────

export default function Certifications() {
  return (
    <section
      id="certifications"
      style={{
        padding: "80px 24px",
        background: "#0d1117",
      }}
    >
      <style>{`
        /* ── Section heading ── */
        .cert-heading {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(28px, 5vw, 44px);
          color: #f1f5f9;
          letter-spacing: -0.03em;
          line-height: 1.1;
          margin-bottom: 48px;
        }
        .cert-heading em {
          font-style: normal;
          color: #4ade80;
        }

        /* ── Grid ── */
        .cert-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 24px;
        }
        @media (max-width: 640px) {
          .cert-grid { grid-template-columns: 1fr; }
        }

        /* ── Card ── */
        .cert-card {
          border-radius: 14px;
          overflow: hidden;
          background: #161b27;
          border: 1px solid rgba(255,255,255,0.07);
          transition: transform 0.35s cubic-bezier(0.16,1,0.3,1),
                      box-shadow 0.3s ease,
                      border-color 0.3s ease;
          cursor: default;
        }
        .cert-card:hover {
          transform: translateY(-6px);
          border-color: rgba(74,222,128,0.3);
          box-shadow: 0 20px 50px rgba(0,0,0,0.45),
                      0 0 0 1px rgba(74,222,128,0.1);
        }

        /* ── Certificate image area ── */
        .cert-img-wrap {
          width: 100%;
          aspect-ratio: 16 / 10;
          background: linear-gradient(135deg, #1e2a1e 0%, #16213e 100%);
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .cert-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }
        .cert-card:hover .cert-img-wrap img {
          transform: scale(1.04);
        }

        /* Placeholder when no image */
        .cert-placeholder {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          height: 100%;
          padding: 24px;
        }
        .cert-placeholder-badge {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: linear-gradient(135deg, #c9a84c, #f59e0b);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 24px rgba(201,168,76,0.35);
        }
        .cert-placeholder-badge svg {
          width: 28px;
          height: 28px;
        }
        .cert-placeholder-lines {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          width: 80%;
        }
        .cert-placeholder-line {
          height: 6px;
          border-radius: 3px;
          background: rgba(255,255,255,0.07);
        }

        /* Shine overlay on image */
        .cert-img-wrap::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            transparent 60%,
            rgba(22,27,39,0.7) 100%
          );
          pointer-events: none;
        }

        /* ── Card body ── */
        .cert-body {
          padding: 16px 18px 18px;
          border-top: 1px solid rgba(255,255,255,0.05);
        }
        .cert-issuer {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #4ade80;
          margin-bottom: 6px;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .cert-issuer::before {
          content: '';
          display: inline-block;
          width: 16px;
          height: 1.5px;
          background: #4ade80;
          border-radius: 2px;
          flex-shrink: 0;
        }
        .cert-title {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 14px;
          color: #f1f5f9;
          line-height: 1.4;
          margin-bottom: 12px;
          letter-spacing: -0.01em;
        }
        .cert-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 6px;
        }
        .cert-date {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          color: #475569;
          font-weight: 500;
        }
        .cert-guid {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9px;
          color: #2d3f55;
          font-weight: 400;
          letter-spacing: 0.04em;
        }
      `}</style>

      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* Heading */}
        <div style={{ marginBottom: 48 }}>
          <p style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#4ade80",
            marginBottom: 12,
          }}>
            Credentials
          </p>
          <h2 className="cert-heading">
            Awards &amp; <em>Certificates</em>
          </h2>
        </div>

        {/* Cards grid */}
        <div className="cert-grid">
          {CERTIFICATES.map((cert, i) => (
            <div key={i} className="cert-card">

              {/* Certificate image or placeholder */}
              <div className="cert-img-wrap">
                {cert.image ? (
                  <img src={cert.image}  />
                ) : (
                  <div className="cert-placeholder">
                    {/* Gold medal badge */}
                    <div className="cert-placeholder-badge">
                      <svg viewBox="0 0 28 28" fill="none">
                        <circle cx="14" cy="14" r="12" stroke="white" strokeWidth="1.5" strokeDasharray="3 2" opacity="0.6"/>
                        <path d="M14 7l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z" fill="white"/>
                      </svg>
                    </div>
                    {/* Fake certificate lines */}
                    <div className="cert-placeholder-lines">
                      <div className="cert-placeholder-line" style={{ width:"55%", background:"rgba(201,168,76,0.25)" }} />
                      <div className="cert-placeholder-line" style={{ width:"80%" }} />
                      <div className="cert-placeholder-line" style={{ width:"65%" }} />
                      <div className="cert-placeholder-line" style={{ width:"45%" }} />
                    </div>
                    {/* Hint text */}
                    <span style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 9,
                      color: "rgba(255,255,255,0.15)",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      marginTop: 4,
                    }}>
                      add certificate image
                    </span>
                  </div>
                )}
              </div>

              {/* Card info */}
              <div className="cert-body">
                <div className="cert-issuer">{cert.issuer}</div>
                <div className="cert-title">{cert.title}</div>
                <div className="cert-meta">
                  <span className="cert-date">📅 {cert.date}</span>
                  <span className="cert-guid">ID: {cert.guid}</span>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}