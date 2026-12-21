export type CoverFit = {
  inset?: string;
  ground?: string;
};

export const coverFits: Record<string, CoverFit> = {
  casher: { inset: "22%", ground: "#f4f8f3" },
  mts: { inset: "12%", ground: "#e40422" },
  flowers: { inset: "8%" },
  civil: { inset: "8%" },
};
