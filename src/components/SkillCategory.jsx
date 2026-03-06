import { useFadeIn } from "../hooks/useFadeIn";

export default function SkillCategory({ cat }) {

  const ref = useFadeIn();

  return (

    <div
      ref={ref}
      className="fade-in"
      style={{
        padding: "16px 18px",
        borderRadius: 12,
        background: "#0c0f1a",
        border: "1px solid rgba(255,255,255,0.06)",
        marginBottom: 12
      }}
    >

      <p
        style={{
          fontFamily: "'JetBrains Mono'",
          fontSize: 9,
          color: "#6366f1",
          fontWeight: 700,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          marginBottom: 9
        }}
      >
        {cat.category}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>

        {cat.items.map(item => (

          <span
            key={item}
            style={{
              fontSize: 12,
              padding: "5px 11px",
              borderRadius: 6,
              background: "rgba(99,102,241,0.07)",
              border: "1px solid rgba(99,102,241,0.18)",
              color: "#94a3b8"
            }}
          >
            {item}
          </span>

        ))}

      </div>

    </div>

  );
}