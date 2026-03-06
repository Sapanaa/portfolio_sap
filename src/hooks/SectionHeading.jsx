import { useFadeIn } from "./useFadeIn";

export default function SectionHeading({ eyebrow, title }) {

  const ref = useFadeIn();

  return (

    <div ref={ref} className="fade-in" style={{ marginBottom: 44 }}>

      <p
        style={{
          fontFamily: "'JetBrains Mono'",
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "#6366f1",
          marginBottom: 12
        }}
      >
        {eyebrow}
      </p>

      <h2
        style={{
          fontFamily: "'Syne'",
          fontWeight: 800,
          fontSize: "clamp(26px, 5vw, 44px)",
          color: "#e0f2fe"
        }}
      >
        {title}
      </h2>

    </div>

  );
}