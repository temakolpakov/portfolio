import { useEffect, useState, type CSSProperties } from "react";
import { useLocation } from "react-router-dom";
import { ringReach, slotFor, workFor, works, type Work } from "../data/orbit";
import { projectKind } from "../data/projects";
import { Arcs } from "./Arcs";
import { Cover } from "./Cover";
import { SoftLink } from "./SoftLink";

const TURN_EVERY = 3400;

export function Orbit() {
  const { hash } = useLocation();
  const landed = workFor(decodeURIComponent(hash.replace(/^#work-/, "")));
  const [active, setActive] = useState<Work>(landed ?? works[0]);
  const [touched, setTouched] = useState(Boolean(landed));

  useEffect(() => {
    if (touched) {
      return;
    }
    const ringShown = window.matchMedia("(min-width: 1000px)").matches;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ringShown || still) {
      return;
    }
    const timer = window.setInterval(() => {
      setActive((current) => works[(works.indexOf(current) + 1) % works.length]);
    }, TURN_EVERY);
    return () => window.clearInterval(timer);
  }, [touched]);

  const pick = (work: Work) => {
    setTouched(true);
    setActive(work);
  };

  return (
    <div className="orbit">
      <Arcs left={ringReach.left} right={ringReach.right} />

      <SoftLink
        className="lens"
        to={`/projects/${active.project.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        style={{ "--tone": active.tone } as CSSProperties}
        onPointerEnter={() => setTouched(true)}
      >
        {works.map((work) => (
          <Cover
            key={work.project.slug}
            work={work}
            eager
            decorative
            className={`lens-face${work === active ? " is-on" : ""}`}
          />
        ))}
      </SoftLink>
      <p className="lens-kind" aria-hidden="true">
        {projectKind(active.project)}
      </p>

      <ol className="works">
        {works.map((work, index) => {
          const { project } = work;
          const slot = slotFor(index);
          const style = { "--t": slot.t, "--c": slot.c, "--i": index } as CSSProperties;
          return (
            <li
              key={project.slug}
              id={`work-${project.slug}`}
              className={`work is-${slot.side}${work === active ? " is-active" : ""}`}
              style={style}
            >
              <SoftLink
                className="work-link"
                to={`/projects/${project.slug}`}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") {
                    pick(work);
                  }
                }}
                onFocus={() => pick(work)}
              >
                <Cover work={work} eager={index < 6} decorative className="work-cover" />
                <span className="work-text">
                  <span className="work-name">{project.name}</span>
                  <span className="work-kind">{projectKind(project)}</span>
                </span>
              </SoftLink>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
