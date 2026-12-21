import type { Project } from "../data/projects";

export function Cover({ project, decorative = false }: { project: Project; decorative?: boolean }) {
  return (
    <span className="cover" data-slug={project.slug}>
      <img src={project.cover} alt={decorative ? "" : project.coverAlt} />
    </span>
  );
}
