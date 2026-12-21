import { useEffect, useLayoutEffect, useState, type CSSProperties } from "react";
import { Link, useLocation } from "react-router-dom";
import { Disc } from "../components/Disc";
import { Trail } from "../components/Trail";
import { stones } from "../data/path";
import { projectKind, projectShots } from "../data/projects";
import { aboutPoints, services, site } from "../data/site";

function useHashLanding() {
  const { hash, pathname } = useLocation();

  useLayoutEffect(() => {
    const id = decodeURIComponent(hash.replace(/^#/, ""));
    if (!id) {
      return;
    }
    const land = () => {
      const target = document.getElementById(id);
      if (!target) {
        return;
      }
      const block = target.classList.contains("step") ? "center" : "start";
      target.scrollIntoView({ block, behavior: "auto" });
    };
    land();
    const frame = requestAnimationFrame(land);
    return () => cancelAnimationFrame(frame);
  }, [hash, pathname]);
}

function useReveal(element: HTMLElement | null) {
  useEffect(() => {
    if (!element || !document.documentElement.classList.contains("motion")) {
      return;
    }
    const steps = Array.from(element.querySelectorAll<HTMLElement>(".step"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    steps.forEach((step) => {
      const rect = step.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        step.classList.add("is-in");
      } else {
        observer.observe(step);
      }
    });
    return () => observer.disconnect();
  }, [element]);
}

const experience = "Опыт — 6 лет, более 50 проектов";

export function HomePage() {
  const [journey, setJourney] = useState<HTMLDivElement | null>(null);
  useHashLanding();
  useReveal(journey);

  return (
    <main className="home">
      <div className="journey" ref={setJourney}>
        <Trail host={journey} />

        <section className="opening" aria-labelledby="hero-title">
          <h1 id="hero-title" className="opening-name">
            Артём
            <br />
            Колпаков
            <span className="trail-dot name-dot" data-trail="start" />
          </h1>
          <p className="opening-line">{aboutPoints[2]}</p>
          <p className="opening-meta">{experience}</p>

          <div className="opening-actions">
            <a className="pill pill-primary" href={site.telegramHref}>
              Написать в Telegram
            </a>
          </div>

          <section className="services" id="services" aria-labelledby="services-title">
            <h2 id="services-title" className="visually-hidden">
              Услуги
            </h2>
            <ul>
              {services.map((service) => (
                <li key={service.title}>
                  <Link className="pill pill-soft" to={`/projects/${service.projectSlug}`}>
                    {service.title}
                    <span className="visually-hidden">, пример: {service.example}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </section>

        <section className="works" id="works" aria-labelledby="works-title">
          <h2 id="works-title" className="trail-head">
            <span className="trail-dot" data-trail="start" />
            Работы
          </h2>

          <ol className="steps">
            {stones.map((stone, index) => {
              const { project } = stone;
              const shots = projectShots(project);
              const side = stone.x >= 0.5 ? "is-right" : "is-left";
              const style = { "--x": stone.x } as CSSProperties;
              return (
                <li
                  key={project.slug}
                  id={`work-${project.slug}`}
                  className={`step size-${stone.size} ${side}${shots.length ? " has-shots" : ""}`}
                  style={style}
                >
                  <Link className="stone" to={`/projects/${project.slug}`} data-trail="stone">
                    <Disc stone={stone} eager={index < 2} decorative />
                    <span className="stone-label">
                      <span className="stone-name">{project.name}</span>
                      <span className="stone-kind">{projectKind(project)}</span>
                    </span>
                  </Link>
                  {shots.length ? (
                    <div className="step-shots">
                      {shots.map((shot) => (
                        <img key={shot.src} src={shot.src} alt={shot.alt} loading="lazy" width={828} height={1792} />
                      ))}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </section>

        <section className="finale" id="contact" aria-labelledby="contact-title">
          <div className="finale-disc">
            <span className="trail-dot trail-end" data-trail="end" />
            <h2 id="contact-title">
              Свяжитесь
              <br />
              со мной
            </h2>
            <a className="pill pill-primary" href={site.telegramHref}>
              Написать в Telegram
            </a>
            <ul className="finale-links">
              <li>
                <a href={site.telegramHref}>{site.telegramLabel}</a>
              </li>
              <li>
                <a href={site.emailHref}>{site.email}</a>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
