import type { PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import ProjectVisual from "./ProjectVisual";
import type { ProjectItem } from "@/types";

const statusLabel: Record<ProjectItem["status"], string> = {
  live: "Live",
  "in-progress": "In progress",
  archived: "Archived",
};

export default function ProjectCard({
  project,
  featured = false,
}: {
  project: ProjectItem;
  featured?: boolean;
}) {
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <article
      className={featured ? "project feature" : "project"}
      onPointerMove={onMove}
    >
      <div className={project.image ? "shot has-img" : "shot"}>
        <ProjectVisual project={project} />
      </div>
      <div className="p-body">
        <div className="badges">
          <span
            className={project.status === "live" ? "badge live" : "badge"}
          >
            {statusLabel[project.status]}
          </span>
          {project.badge && <span className="badge">{project.badge}</span>}
        </div>
        <h3>{project.title}</h3>
        <p className="tagline">{project.tagline}</p>
        <p>{project.description}</p>
        {project.note && <p className="private">{project.note}</p>}
        {(project.githubUrl || project.liveUrl) && (
          <div className="p-links">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} on GitHub`}
              >
                GitHub <ArrowUpRight aria-hidden="true" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} live site`}
              >
                Live site <ArrowUpRight aria-hidden="true" />
              </a>
            )}
          </div>
        )}
        <ul className="tags" aria-label="Tech stack">
          {project.techStack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
