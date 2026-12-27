import { projects } from "@/data/projects";
import Section from "@/components/shared/Section";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection() {
  return (
    <Section
      id="projects"
      title="Projects"
      hint="Systems and products I've built end to end."
    >
      <div className="projects">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} featured={i === 0} />
        ))}
      </div>
    </Section>
  );
}
