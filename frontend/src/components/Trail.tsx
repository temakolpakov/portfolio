import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Point = { x: number; y: number };

function smoothPath(points: Point[]): string {
  if (points.length < 2) {
    return "";
  }
  const round = (value: number) => Math.round(value * 10) / 10;
  let d = `M ${round(points[0].x)} ${round(points[0].y)}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C ${round(c1.x)} ${round(c1.y)}, ${round(c2.x)} ${round(c2.y)}, ${round(p2.x)} ${round(p2.y)}`;
  }
  return d;
}

type Geometry = { d: string; width: number; height: number };

export function Trail({ host }: { host: HTMLElement | null }) {
  const [geometry, setGeometry] = useState<Geometry | null>(null);
  const progress = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    const element = host;
    if (!element) {
      return;
    }

    const measure = () => {
      const box = element.getBoundingClientRect();
      const nodes = Array.from(element.querySelectorAll<HTMLElement>("[data-trail]"));
      const points = nodes.filter((node) => node.getClientRects().length > 0).map((node) => {
        const rect = node.getBoundingClientRect();
        return { x: rect.left + rect.width / 2 - box.left, y: rect.top + rect.height / 2 - box.top };
      });
      setGeometry({ d: smoothPath(points), width: box.width, height: box.height });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, [host]);

  useEffect(() => {
    const path = progress.current;
    const element = host;
    if (!path || !element || !geometry) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      path.style.strokeDasharray = "none";
      return;
    }

    const length = path.getTotalLength();
    const samples: { at: number; y: number }[] = [];
    for (let at = 0; at <= length; at += 12) {
      samples.push({ at, y: path.getPointAtLength(at).y });
    }
    path.style.strokeDasharray = `${length} ${length}`;

    let frame = 0;
    const update = () => {
      frame = 0;
      const reach = window.innerHeight * 0.64 - element.getBoundingClientRect().top;
      let drawn = 0;
      for (const sample of samples) {
        if (sample.y > reach) {
          break;
        }
        drawn = sample.at;
      }
      path.style.strokeDashoffset = `${length - drawn}`;
    };
    const schedule = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [geometry, host]);

  if (!geometry) {
    return null;
  }

  return (
    <svg
      className="trail"
      width={geometry.width}
      height={geometry.height}
      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      aria-hidden="true"
      focusable="false"
    >
      <path className="trail-bed" d={geometry.d} />
      <path className="trail-walked" ref={progress} d={geometry.d} />
    </svg>
  );
}
