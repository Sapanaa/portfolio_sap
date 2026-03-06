import { useFadeIn } from "../hooks/useFadeIn";

export default function ExperienceCard({ exp, isMobile }) {

  const ref = useFadeIn();

  return (
    <div
      ref={ref}
      className="fade-in exp-card"
      style={{ marginLeft: isMobile ? 26 : 34, position: "relative" }}
    >

      <div
        style={{
          position: "absolute",
          left: isMobile ? -31 : -39,
          top: 22,
          width: 11,
          height: 11,
          borderRadius: "50%",
          zIndex: 1,
          background: exp.current ? "#6366f1" : "#1e293b",
          border: `2px solid ${exp.current ? "#6366f1" : "#334155"}`,
          boxShadow: exp.current ? "0 0 12px rgba(99,102,241,0.5)" : "none",
          animation: exp.current ? "pulse-dot 2s infinite" : "none"
        }}
      />

      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
        <div>
          <h3 style={{ fontFamily: "'Syne'", fontWeight: 700, color: "#e0f2fe" }}>
            {exp.role}
          </h3>

          <p style={{ color: "#6366f1" }}>
            {exp.company}
          </p>
        </div>

        <span style={{ fontSize: 10 }}>
          {exp.period}
        </span>
      </div>

      <p style={{ marginTop: 9 }}>
        {exp.desc}
      </p>

      <div style={{ display: "flex", gap: 6 }}>
        {exp.tags.map(tag => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

    </div>
  );
}