import { getProject, type Project } from "./projects";

export type Work = {
  project: Project;
  tone: string;
  inset?: string;
  ground?: string;
};

export type Slot = {
  side: "left" | "right";
  /** Vertical offset from the lens centre, as a share of the ring radius. */
  t: number;
  /** Horizontal offset of the same point on the ring. */
  c: number;
};

const LEFT_COUNT = 8;
const STEP = 0.222;

/* Long names sit at the ends of each arc, where the ring leaves them the most room. */
const ring: (Omit<Work, "project"> & { slug: string })[] = [
  { slug: "sber", tone: "#21a038" },
  { slug: "mts", tone: "#e40422", inset: "15%", ground: "#e40422" },
  { slug: "casher", tone: "#16202b", inset: "27%" },
  { slug: "volleyball", tone: "#5b6876" },
  { slug: "dreamers", tone: "#4c6fff" },
  { slug: "krok", tone: "#3fbf35" },
  { slug: "2x2", tone: "#f0587a" },
  { slug: "content-panel", tone: "#2a9fd6", inset: "17%" },
  { slug: "staff-tests", tone: "#4b3a4e" },
  { slug: "astrology", tone: "#2b3a7a" },
  { slug: "flowers", tone: "#6b7d6a", inset: "9%" },
  { slug: "schedule", tone: "#c8102e" },
  { slug: "diets", tone: "#a88a78" },
  { slug: "lina-dianova", tone: "#d9776b" },
  { slug: "civil", tone: "#16202b", inset: "8%" },
];

export const works: Work[] = ring.map(({ slug, ...rest }) => {
  const project = getProject(slug);
  if (!project) {
    throw new Error(`Unknown project on the ring: ${slug}`);
  }
  return { project, ...rest };
});

export function workFor(slug: string | undefined): Work | undefined {
  return works.find((work) => work.project.slug === slug);
}

export function slotFor(index: number): Slot {
  const left = index < LEFT_COUNT;
  const count = left ? LEFT_COUNT : works.length - LEFT_COUNT;
  const place = left ? index : index - LEFT_COUNT;
  const t = (place - (count - 1) / 2) * STEP;
  return { side: left ? "left" : "right", t, c: Math.sqrt(1 - t * t) };
}

function reach(index: number): number {
  return (Math.asin(Math.abs(slotFor(index).t)) * 180) / Math.PI;
}

/** How far each arc has to run to end under its outermost cover, in degrees. */
export const ringReach = { left: reach(0), right: reach(LEFT_COUNT) };
