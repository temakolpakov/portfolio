import { getProject, type Project } from "./projects";

export type Stone = {
  project: Project;
  size: "l" | "m" | "s";
  x: number;
  tone: string;
  inset?: string;
  ground?: string;
};

const route: (Omit<Stone, "project"> & { slug: string })[] = [
  { slug: "mts", size: "l", x: 0.86, tone: "#e40422", inset: "15%", ground: "#e40422" },
  { slug: "sber", size: "m", x: 0.2, tone: "#21a038" },
  { slug: "casher", size: "m", x: 0.62, tone: "#16202b", inset: "27%" },
  { slug: "volleyball", size: "l", x: 0.1, tone: "#5b6876" },
  { slug: "dreamers", size: "m", x: 0.74, tone: "#4c6fff" },
  { slug: "2x2", size: "m", x: 0.34, tone: "#f0587a" },
  { slug: "krok", size: "s", x: 0.88, tone: "#3fbf35" },
  { slug: "content-panel", size: "m", x: 0.52, tone: "#2a9fd6" },
  { slug: "astrology", size: "s", x: 0.14, tone: "#2b3a7a" },
  { slug: "lina-dianova", size: "s", x: 0.66, tone: "#d9776b" },
  { slug: "flowers", size: "m", x: 0.3, tone: "#6b7d6a", inset: "9%" },
  { slug: "civil", size: "s", x: 0.84, tone: "#16202b", inset: "8%" },
  { slug: "diets", size: "s", x: 0.46, tone: "#a88a78" },
  { slug: "staff-tests", size: "s", x: 0.1, tone: "#4b3a4e" },
  { slug: "schedule", size: "s", x: 0.62, tone: "#c8102e" },
];

export const stones: Stone[] = route.map(({ slug, ...rest }) => {
  const project = getProject(slug);
  if (!project) {
    throw new Error(`Unknown project on the trail: ${slug}`);
  }
  return { project, ...rest };
});

export function stoneFor(slug: string): Stone | undefined {
  return stones.find((stone) => stone.project.slug === slug);
}
