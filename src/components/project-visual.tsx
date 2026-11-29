import Image from "next/image";
import { Globe, HeartPulse } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectVisual({
  project,
  large = false,
}: {
  project: Project;
  large?: boolean;
}) {
  if (project.kind === "private") {
    return (
      <div className="private-project-visual">
        <HeartPulse size={42} strokeWidth={1.3} aria-hidden="true" />
        <span className="eyebrow">HEALTHCARE & WELLNESS</span>
        <p>Supporting the everyday medication routine.</p>
      </div>
    );
  }
  return (
    <div
      className={`project-preview ${large ? "project-preview-large" : ""}`}
      data-project={project.slug}
    >
      <div className="project-browser">
        <div className="project-browser-bar" aria-hidden="true">
          <span className="browser-dots">
            <i />
            <i />
            <i />
          </span>
          <span>{project.domain}</span>
          <Globe size={13} />
        </div>
        <div className="project-screen">
          <Image
            src={project.screenshots.cover}
            alt={`${project.name} public website preview`}
            width={1440}
            height={960}
            sizes={
              large
                ? "(max-width: 1200px) 100vw, 1100px"
                : "(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 560px"
            }
            preload={large}
          />
        </div>
      </div>
      <span className="project-preview-label">PUBLIC WEBSITE PREVIEW</span>
    </div>
  );
}
