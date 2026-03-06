import { useFadeIn } from "../../hooks/useFadeIn";

export default function ProjectCard({ project, onSelect }) {
  const ref = useFadeIn();
  const accent = project.accent || "#818cf8";

  return (
    <div
      ref={ref}
      className="fade-in proj-card"
      onClick={() => onSelect(project)}
      style={{
        position: "relative",
        borderRadius: 16,
        overflow: "hidden",
        cursor: "pointer",
        background: "linear-gradient(160deg, #13110f 0%, #0e0c0a 100%)",
        border: "1px solid rgba(255,255,255,0.09)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.55), 0 1px 0 rgba(255,255,255,0.04) inset",
        display: "flex",
        flexDirection: "column",
      }}
    >

      {/* ── TOP SHEEN ── */}
      <div style={{
        position: "absolute", top: 0, left: "10%", right: "10%", height: 1, zIndex: 10,
        background: `linear-gradient(90deg, transparent, ${accent}70, transparent)`,
      }} />

      {/* ── IMAGE ── */}
      <div style={{ position: "relative", height: 200, overflow: "hidden", flexShrink: 0 }}>
        <img
          src={project.image}
          alt={project.title}
          style={{
            width: "100%", height: "100%", objectFit: "cover", display: "block",
            filter: "brightness(0.6) saturate(0.85)",
          }}
        />

        {/* vignette */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, #0e0c0a 0%, rgba(14,12,10,0.7) 42%, rgba(14,12,10,0.1) 75%, transparent 100%)",
        }} />

        {/* domain pill */}
        <span style={{
          position: "absolute", top: 13, left: 13,
          fontSize: 8.5, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase",
          padding: "4px 10px", borderRadius: 20,
          background: "rgba(0,0,0,0.55)",
          border: `1px solid ${accent}50`,
          color: accent,
          fontFamily: "'JetBrains Mono', 'Courier New', monospace",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
        }}>
          {project.domain}
        </span>

        {/* title */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0 15px 15px" }}>
          <h3 style={{
            margin: 0,
            fontFamily: "'Syne', 'Georgia', serif",
            fontWeight: 900,
            fontSize: 17,
            lineHeight: 1.25,
            letterSpacing: "-0.02em",
            color: "#ffffff",
            textShadow: "0 2px 14px rgba(0,0,0,0.9)",
          }}>
            {project.title}
          </h3>
        </div>
      </div>

      {/* ── BODY ── */}
      <div style={{
        padding: "15px 16px 17px",
        display: "flex", flexDirection: "column", gap: 13, flex: 1,
        position: "relative",
      }}>

        {/* accent left bar */}
        <div style={{
          position: "absolute", left: 0, top: 14, bottom: 14,
          width: 2.5, borderRadius: 2,
          background: `linear-gradient(to bottom, ${accent}, transparent)`,
          opacity: 0.7,
        }} />

        {/* description */}
        <p style={{
          color: "#a89880",
          fontSize: 12.5, lineHeight: 1.7, margin: 0,
          fontFamily: "'DM Sans', system-ui, sans-serif",
        }}>
          {project.description}
        </p>

        {/* divider */}
        <div style={{
          height: 1,
          background: `linear-gradient(90deg, ${accent}35, rgba(255,255,255,0.04) 55%, transparent)`,
        }} />

        {/* footer */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>

          {/* tags */}
          <div style={{ display: "flex", gap: 5, flexWrap: "wrap", flex: 1 }}>
            {project.tags.slice(0, 3).map(tag => (
              <span key={tag} style={{
                fontSize: 10, fontWeight: 600,
                padding: "3px 8px", borderRadius: 5,
                background: `${accent}14`,
                border: `1px solid ${accent}30`,
                color: accent,
                fontFamily: "monospace", letterSpacing: "0.04em", whiteSpace: "nowrap",
              }}>
                {tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <button
            onClick={e => { e.stopPropagation(); onSelect(project); }}
            style={{
              flexShrink: 0,
              padding: "7px 15px", borderRadius: 8,
              fontSize: 11, fontWeight: 700,
              display: "flex", alignItems: "center", gap: 5,
              background: `linear-gradient(135deg, ${accent}, ${accent}99)`,
              color: "#ffffff",
              border: `1px solid ${accent}60`,
              cursor: "pointer",
              fontFamily: "monospace", letterSpacing: "0.05em",
              boxShadow: `0 4px 14px ${accent}40`,
            }}
          >
            Case Study →
          </button>
        </div>
      </div>

      {/* ── BOTTOM SHIMMER ── */}
      <div style={{
        position: "absolute", bottom: 0, left: "15%", right: "15%", height: 1,
        background: `linear-gradient(90deg, transparent, ${accent}50, transparent)`,
      }} />

    </div>
  );
}