export default function Tag({ children, color = "#6366f1" }) {

  return (

    <span
      style={{
        fontSize: 10,
        fontWeight: 600,
        padding: "3px 9px",
        borderRadius: 4,
        background: `${color}12`,
        border: `1px solid ${color}30`,
        color: color,
        fontFamily: "'JetBrains Mono', monospace",
        letterSpacing: "0.06em"
      }}
    >
      {children}
    </span>

  );
}