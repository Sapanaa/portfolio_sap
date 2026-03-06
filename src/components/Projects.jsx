import { PROJECTS } from "../data/data";
import useBreakpoint from "../hooks/useBreakpoint";
import SectionHeading from "../hooks/SectionHeading";
import ProjectCard from "./card/ProjectCard";

export default function Projects({ onSelect }) {
  const { isMobile } = useBreakpoint();
  return (
    <section id="projects" style={{ padding: isMobile ? "68px 20px" : "88px 32px", background: "#07090f" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionHeading eyebrow="Selected work" title="Projects" />
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(295px, 1fr))", gap: 18 }}>
         {PROJECTS.map(project => (

            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelect}
            />

          ))}
        </div>
      </div>
    </section>
  );
}
