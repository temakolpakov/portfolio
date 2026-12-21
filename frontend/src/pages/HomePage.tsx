import { useLayoutEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { nearbyLabel, nearestProjects, projects } from "../data/projects";
import { aboutLong, aboutPoints, services, site, stack } from "../data/site";

const storageKey = "portfolio-selected";

function readSelection(): string {
  const saved = sessionStorage.getItem(storageKey);
  if (saved && projects.some((project) => project.slug === saved)) {
    return saved;
  }
  return "volleyball";
}

export function HomePage() {
  const [selectedSlug, setSelectedSlug] = useState(readSelection);
  const selected = projects.find((project) => project.slug === selectedSlug) ?? projects[1];
  const nearest = nearestProjects(selected.slug);
  const location = useLocation();

  useLayoutEffect(() => {
    let settleUntil = 0;

    const scrollToHash = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (!id) {
        return;
      }
      document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "auto" });
    };

    const settle = () => {
      settleUntil = Date.now() + 2000;
      scrollToHash();
    };

    const onAssetReady = () => {
      if (Date.now() <= settleUntil) {
        scrollToHash();
      }
    };

    settle();
    window.addEventListener("hashchange", settle);

    const pending = Array.from(document.images).filter((image) => !image.complete);
    pending.forEach((image) => {
      image.addEventListener("load", onAssetReady);
      image.addEventListener("error", onAssetReady);
    });

    return () => {
      window.removeEventListener("hashchange", settle);
      pending.forEach((image) => {
        image.removeEventListener("load", onAssetReady);
        image.removeEventListener("error", onAssetReady);
      });
    };
  }, [location.hash, location.pathname]);

  const chooseProject = (slug: string) => {
    setSelectedSlug(slug);
    sessionStorage.setItem(storageKey, slug);
  };

  const moveSelection = (direction: 1 | -1) => {
    const focusedId = document.activeElement instanceof HTMLElement ? document.activeElement.id : "";
    const focusedSlug = focusedId.startsWith("work-") ? focusedId.slice("work-".length) : selected.slug;
    const index = projects.findIndex((project) => project.slug === focusedSlug);
    const next = projects[(index + direction + projects.length) % projects.length];
    chooseProject(next.slug);
    document.getElementById(`work-${next.slug}`)?.focus({ preventScroll: true });
  };

  return (
    <main className="home-page">
      <section className="opening" aria-labelledby="hero-title">
        <h1 id="hero-title">{site.role}</h1>
        <p className="lead">{aboutPoints[2]}</p>
        <a className="button" href={site.telegramHref}>
          Написать в Telegram
        </a>

        <div className="opening-field">
          <article className="record" aria-live="polite">
            <h2>{selected.name}</h2>
            <p className="record-brief">{selected.brief}</p>
            <p>{selected.summary}</p>
            <ul>
              {selected.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <Link className="text-link" to={`/projects/${selected.slug}`}>
              Открыть проект
            </Link>
            <div className="nearest">
              <p>{nearbyLabel(selected)}</p>
              <ul>
                {nearest.map((project) => (
                  <li key={project.slug}>
                    <button type="button" onClick={() => chooseProject(project.slug)}>
                      {project.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <div className="name-field" id="works">
            <h2>Работы</h2>
            <p>{projects.length} проектов. Имя открывает запись.</p>
            <ul
              onKeyDown={(event) => {
                if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                  event.preventDefault();
                  moveSelection(1);
                }
                if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                  event.preventDefault();
                  moveSelection(-1);
                }
              }}
            >
              {projects.map((project) => {
                const current = project.slug === selected.slug;
                return (
                  <li key={project.slug}>
                    <button
                      id={`work-${project.slug}`}
                      type="button"
                      className={current ? "is-current" : undefined}
                      aria-pressed={current}
                      onClick={() => chooseProject(project.slug)}
                    >
                      {project.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <section className="band" id="services">
        <h2>Услуги</h2>
        <ul className="service-list">
          {services.map((service) => (
            <li key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <Link to={`/projects/${service.projectSlug}`}>{service.example}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="band" id="about">
        <h2>Обо мне</h2>
        <ul className="about-points">
          {aboutPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      <section className="band" id="approach">
        <h2>Как я работаю</h2>
        <div className="prose">
          {aboutLong.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="band" id="stack">
        <h2>С чем я работаю</h2>
        <ul className="stack-list">
          {stack.map((item) => (
            <li key={item.name}>
              <strong>{item.name}</strong>
              <span>{item.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="band demonstration" id="demonstration">
        <h2>{projects[1].name}</h2>
        <p>{projects[1].summary}</p>
        <div className="shots">
          {projects[1].gallery
            .filter((image) => image.src.endsWith(".PNG"))
            .map((image) => (
              <img key={image.src} src={image.src} alt={image.alt} />
            ))}
        </div>
        <Link className="text-link" to="/projects/volleyball">
          Открыть проект
        </Link>
      </section>

      <section className="band contact" id="contact">
        <h2>Связаться</h2>
        <div className="contact-row">
          <div>
            <h3>Telegram</h3>
            <p>{site.telegramLabel}</p>
            <a className="button" href={site.telegramHref}>
              Написать в Telegram
            </a>
          </div>
          <div>
            <h3>Email</h3>
            <p>{site.email}</p>
            <a className="button" href={site.emailHref}>
              Написать на почту
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
