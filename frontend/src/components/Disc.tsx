import type { CSSProperties } from "react";
import type { Stone } from "../data/path";

type DiscProps = {
  stone: Stone;
  eager?: boolean;
  decorative?: boolean;
  className?: string;
};

export function Disc({ stone, eager = false, decorative = false, className }: DiscProps) {
  const style = {
    "--tone": stone.tone,
    ...(stone.inset ? { "--inset": stone.inset } : {}),
    ...(stone.ground ? { background: stone.ground } : {}),
  } as CSSProperties;
  return (
    <span className={["disc", stone.inset ? "is-padded" : "", className ?? ""].join(" ").trim()} style={style}>
      <img
        src={stone.project.cover}
        alt={decorative ? "" : stone.project.coverAlt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        width={640}
        height={640}
      />
    </span>
  );
}
