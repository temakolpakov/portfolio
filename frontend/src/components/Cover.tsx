import type { CSSProperties } from "react";
import type { Work } from "../data/orbit";

type CoverProps = {
  work: Work;
  eager?: boolean;
  decorative?: boolean;
  className?: string;
};

export function Cover({ work, eager = false, decorative = false, className }: CoverProps) {
  const style = {
    "--tone": work.tone,
    "--ground": work.ground ?? "#ffffff",
    "--inset": work.inset ?? "0%",
  } as CSSProperties;

  return (
    <span
      className={["cover", work.inset ? "is-padded" : "", className ?? ""].filter(Boolean).join(" ")}
      style={style}
    >
      <img
        src={work.project.cover}
        alt={decorative ? "" : work.project.coverAlt}
        loading={eager ? "eager" : "lazy"}
        decoding={eager ? "sync" : "async"}
        width={640}
        height={640}
      />
    </span>
  );
}
