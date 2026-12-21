import type { CSSProperties } from "react";
import type { Project } from "../data/projects";

type MedallionSize = "sm" | "md" | "lg";

type CoverFraming = {
  fit: "cover" | "contain";
  padRatio?: number;
  bg: string;
  bordered?: boolean;
};

const coverFraming: Record<string, CoverFraming> = {
  mts: { fit: "contain", padRatio: 0.14, bg: "#e30611" },
  casher: { fit: "contain", padRatio: 0.17, bg: "#ffffff", bordered: true },
  "content-panel": { fit: "contain", padRatio: 0.15, bg: "#ffffff", bordered: true },
  flowers: { fit: "contain", padRatio: 0.11, bg: "#ffffff", bordered: true },
  krok: { fit: "contain", padRatio: 0.06, bg: "#6ce74e" },
  schedule: { fit: "cover", bg: "#ffffff", bordered: true },
  sber: { fit: "cover", bg: "#ffffff", bordered: true },
  volleyball: { fit: "cover", bg: "#ffffff", bordered: true },
  civil: { fit: "cover", bg: "#ffffff", bordered: true },
};

const defaultFraming: CoverFraming = {
  fit: "cover",
  bg: "#f1f3ef",
};

type Props = {
  project: Project;
  size?: MedallionSize;
  decorative?: boolean;
};

export function ProjectMedallion({ project, size = "md", decorative = false }: Props) {
  const framing = coverFraming[project.slug] ?? defaultFraming;
  const style = {
    backgroundColor: framing.bg,
    "--medallion-pad": framing.padRatio ?? 0,
  } as CSSProperties;

  return (
    <span
      className={`medallion medallion--${size}${framing.bordered ? " medallion--bordered" : ""}`}
      style={style}
    >
      <img
        src={project.cover}
        alt={decorative ? "" : project.coverAlt}
        aria-hidden={decorative ? true : undefined}
        loading={size === "lg" ? "eager" : "lazy"}
        decoding="async"
        style={{ objectFit: framing.fit }}
      />
    </span>
  );
}
