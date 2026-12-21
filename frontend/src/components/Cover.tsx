import type { CSSProperties } from "react";
import { coverFits } from "../data/covers";
import type { Project } from "../data/projects";

type CoverProps = {
  project: Project;
  eager?: boolean;
  decorative?: boolean;
  className?: string;
};

export function Cover({ project, eager = false, decorative = false, className }: CoverProps) {
  const fit = coverFits[project.slug];
  const style = {
    ...(fit?.inset ? { "--inset": fit.inset } : {}),
    ...(fit?.ground ? { background: fit.ground } : {}),
  } as CSSProperties;

  return (
    <span
      className={["cover", fit?.inset ? "is-padded" : "", className ?? ""].join(" ").trim()}
      style={style}
    >
      <img
        src={project.cover}
        alt={decorative ? "" : project.coverAlt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        width={640}
        height={480}
      />
    </span>
  );
}
