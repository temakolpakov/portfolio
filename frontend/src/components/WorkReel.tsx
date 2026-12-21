import { useEffect, useLayoutEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";
import type { Project } from "../data/projects";
import { useReducedMotion } from "../hooks/useReducedMotion";

type WorkReelProps = {
  items: Project[];
  selectedSlug: string;
  onSelect: (slug: string) => void;
  onOpen?: (slug: string) => void;
  label: string;
};

export function WorkReel({ items, selectedSlug, onSelect, onOpen, label }: WorkReelProps) {
  const reduced = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startOffset: 0,
    moved: false,
  });
  const offsetRef = useRef(0);

  const selectedIndex = Math.max(
    0,
    items.findIndex((item) => item.slug === selectedSlug),
  );

  const moveBy = (direction: 1 | -1) => {
    const next = items[(selectedIndex + direction + items.length) % items.length];
    if (next) {
      onSelect(next.slug);
    }
  };

  const measureOffset = (index: number) => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const item = track?.children[index] as HTMLElement | undefined;
    if (!viewport || !track || !item) {
      return 0;
    }
    return viewport.clientWidth / 2 - (item.offsetLeft + item.offsetWidth / 2);
  };

  const applyOffset = (value: number, animate: boolean) => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    offsetRef.current = value;
    track.style.transition = animate && !reduced ? "transform 280ms cubic-bezier(0.23, 1, 0.32, 1)" : "none";
    track.style.transform = `translate3d(${value}px, 0, 0)`;
  };

  useLayoutEffect(() => {
    if (reduced) {
      return;
    }
    applyOffset(measureOffset(selectedIndex), true);
    void document.fonts.ready.then(() => applyOffset(measureOffset(selectedIndex), false));
  }, [items, reduced, selectedIndex]);

  useEffect(() => {
    if (reduced) {
      return;
    }
    const onResize = () => applyOffset(measureOffset(selectedIndex), false);
    window.addEventListener("resize", onResize);
    const viewport = viewportRef.current;
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) < Math.abs(event.deltaY) && Math.abs(event.deltaY) < 8) {
        return;
      }
      event.preventDefault();
      const direction = event.deltaX + event.deltaY > 0 ? 1 : -1;
      moveBy(direction);
    };
    viewport?.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("resize", onResize);
      viewport?.removeEventListener("wheel", onWheel);
    };
  }, [items, reduced, selectedIndex]);

  const nearestIndex = (offset: number) => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) {
      return selectedIndex;
    }
    const center = viewport.clientWidth / 2 - offset;
    let best = 0;
    let bestDistance = Number.POSITIVE_INFINITY;
    Array.from(track.children).forEach((child, index) => {
      const item = child as HTMLElement;
      const itemCenter = item.offsetLeft + item.offsetWidth / 2;
      const distance = Math.abs(itemCenter - center);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = index;
      }
    });
    return best;
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      moveBy(1);
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      moveBy(-1);
    }
    if (event.key === "Home") {
      event.preventDefault();
      onSelect(items[0].slug);
    }
    if (event.key === "End") {
      event.preventDefault();
      onSelect(items[items.length - 1].slug);
    }
    if (event.key === "Enter" && onOpen) {
      event.preventDefault();
      onOpen(selectedSlug);
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.button !== 0) {
      return;
    }
    drag.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startOffset: offsetRef.current,
      moved: false,
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active || event.pointerId !== drag.current.pointerId) {
      return;
    }
    const delta = event.clientX - drag.current.startX;
    if (!drag.current.moved && Math.abs(delta) > 10) {
      drag.current.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (!drag.current.moved) {
      return;
    }
    applyOffset(drag.current.startOffset + delta, false);
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active || event.pointerId !== drag.current.pointerId) {
      return;
    }
    const moved = drag.current.moved;
    drag.current.active = false;
    if (!moved) {
      return;
    }
    const nextIndex = nearestIndex(offsetRef.current);
    const next = items[nextIndex];
    if (next) {
      onSelect(next.slug);
      applyOffset(measureOffset(nextIndex), true);
    }
  };

  if (reduced) {
    return (
      <div className="reel reel-static" role="listbox" aria-label={label} tabIndex={0} onKeyDown={onKeyDown}>
        {items.map((project) => (
          <button
            key={project.slug}
            id={`work-${project.slug}`}
            type="button"
            role="option"
            aria-selected={project.slug === selectedSlug}
            className={project.slug === selectedSlug ? "reel-name is-current" : "reel-name"}
            onClick={() => onSelect(project.slug)}
            onDoubleClick={() => onOpen?.(project.slug)}
          >
            {project.name}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div
      className="reel"
      ref={viewportRef}
      role="listbox"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <div className="reel-track" ref={trackRef}>
        {items.map((project, index) => {
          const distance = Math.abs(index - selectedIndex);
          return (
            <button
              key={project.slug}
              id={`work-${project.slug}`}
              type="button"
              role="option"
              aria-selected={project.slug === selectedSlug}
              className={project.slug === selectedSlug ? "reel-name is-current" : "reel-name"}
              style={{
                opacity: Math.max(0.78, 1 - distance * 0.06),
                transform: `scale(${Math.max(0.86, 1 - distance * 0.04)})`,
              }}
              onClick={() => {
                if (drag.current.moved) {
                  return;
                }
                if (project.slug === selectedSlug) {
                  onOpen?.(project.slug);
                  return;
                }
                onSelect(project.slug);
              }}
            >
              {project.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
