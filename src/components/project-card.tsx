import Link from "next/link";
import type { PublicProject } from "@/data/projects";
import { ProjectVisual } from "@/components/project-visual";
import { Reveal } from "@/components/reveal";

export function ProjectCard({
  project,
  index,
}: {
  project: PublicProject;
  index: number;
}) {
  return (
    <Reveal delay={(index % 2) * 0.08} className="project-card">
      <Link
        href={`/projects/${project.slug}`}
        className="project-cover-link"
        aria-label={`View ${project.name} project details`}
      >
        <ProjectVisual project={project} />
      </Link>
      <div className="project-card-content">
        <span className="eyebrow">{project.category}</span>
        <h3>
          <Link href={`/projects/${project.slug}`}>{project.name}</Link>
        </h3>
        <p className="project-card-summary">{project.summary}</p>
        <p className="project-card-role">{project.role}</p>
        <div className="tag-list">
          {project.stack.slice(0, 4).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="project-card-actions">
          <Link className="text-link" href={`/projects/${project.slug}`}>
            Explore project<span className="sr-only">: {project.name}</span>
          </Link>
          <a
            className="project-site-link"
            href={project.website}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit website
            <span className="sr-only">
              : {project.name} (opens in a new tab)
            </span>
          </a>
        </div>
      </div>
    </Reveal>
  );
}
