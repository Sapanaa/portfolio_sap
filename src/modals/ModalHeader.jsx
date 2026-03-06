import useBreakpoint from "../hooks/useBreakpoint";
import { T } from "../data/data";

export default function ModalHeader({ domain, title, titleAccent, desc, tags, accentImg }) {
  const { isMobile } = useBreakpoint();
  return (
    <div style={{ padding: isMobile ? "24px 20px 20px" : "32px 36px 24px", borderBottom:`1px solid ${T.border}`, position:"relative", overflow:"hidden" }}>
      {accentImg && <div style={{ position:"absolute", inset:0, backgroundImage:`url(${accentImg})`, backgroundSize:"cover", backgroundPosition:"center", opacity:0.06, filter:"grayscale(1)" }} />}
      <div style={{ position:"relative", zIndex:1 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
          <div className="gold-line" />
          <span className="sec-label">{domain}</span>
        </div>
        <h2 style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize: isMobile ? 22 : 28, color:T.white, letterSpacing:"-0.02em", lineHeight:1.2, marginBottom:10 }}>
          {title} <em style={{ color:T.gold, fontWeight:400 }}>{titleAccent}</em>
        </h2>
        <p style={{ fontFamily:"'Outfit',sans-serif", fontWeight:300, fontSize:13, color:T.muted, lineHeight:1.75, maxWidth:520, marginBottom:14 }}>{desc}</p>
        <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
          {tags.map(t => <span key={t} style={{ fontFamily:"'DM Mono',monospace", fontSize:9, padding:"3px 9px", border:`1px solid rgba(201,168,76,0.22)`, borderRadius:2, color:T.goldDim, letterSpacing:"0.08em" }}>{t}</span>)}
        </div>
      </div>
    </div>
  );
}