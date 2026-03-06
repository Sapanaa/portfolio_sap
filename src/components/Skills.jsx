import { useState, useRef, useEffect } from "react";
import SectionHeading from "../hooks/SectionHeading";
import { SKILLS } from "../data/data";
import useBreakpoint from "../hooks/useBreakpoint";     
import SkillCategory from "./SkillCategory"; 

export default function Skills() {
  const { isMobile } = useBreakpoint();
  const [visible, setVisible] = useState(false);
  const secRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.08 });
    if (secRef.current) obs.observe(secRef.current);
    return () => obs.disconnect();
  }, []);

  const proficiencies = [
    { name: "Python / ML", pct: 90 }, { name: "Power BI / DAX", pct: 82 },
    { name: "SQL", pct: 85 }, { name: "MLOps / Docker", pct: 75 }, { name: "Data Viz", pct: 88 },
  ];

  return (
    <section id="skills" ref={secRef} style={{ padding: isMobile ? "68px 20px" : "88px 32px", background: "#07090f" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionHeading eyebrow="What I work with" title="Skills & Tools" />
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? 20 : 40 }}>
          <div>
          {SKILLS.map((cat) => (
  <SkillCategory
    key={cat.category}
    cat={cat}
  />
))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, justifyContent: "center" }}>
            {proficiencies.map((p, i) => (
              <div key={p.name}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontFamily: "'Epilogue', sans-serif", fontSize: 13, color: "#94a3b8", fontWeight: 500 }}>{p.name}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "#6366f1", fontWeight: 600 }}>{p.pct}%</span>
                </div>
                <div style={{ height: 5, borderRadius: 3, background: "rgba(99,102,241,0.1)", overflow: "hidden" }}>
                  {visible && <div className="skill-bar-fill" style={{ width: `${p.pct}%`, animationDelay: `${i * 0.1}s` }} />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
