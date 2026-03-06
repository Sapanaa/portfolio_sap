import useBreakpoint from "../hooks/useBreakpoint";
import { EXPERIENCE } from "../data/data";
import ExperienceCard from "./ExperienceCard";
import SectionHeading from "../hooks/SectionHeading";

export default function Experience() {
  const { isMobile } = useBreakpoint();
  return (
    <section id="experience" style={{ padding: isMobile ? "68px 20px" : "88px 32px", background: "linear-gradient(to bottom, #07090f, #0a0c16)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionHeading eyebrow="Where I've worked" title="Experience" />
        <div style={{ display: "flex", flexDirection: "column", gap: 12}}>
          {EXPERIENCE.map((exp, i) => (
            <ExperienceCard
              key={i}
              exp={exp}
              isMobile={isMobile}
            />
          ))}
          
        </div>
      </div>
    </section>
  );
}