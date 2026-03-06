export function SectionLabel({ children, color = "#0ea5e9" }) {

  return (

    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 14
      }}
    >

      <div
        style={{
          width: 3,
          height: 14,
          borderRadius: 2,
          background: color,
          flexShrink: 0
        }}
      />

      <span
        style={{
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: color,
          fontFamily: "'JetBrains Mono', monospace"
        }}
      >
        {children}
      </span>

    </div>

  );

}