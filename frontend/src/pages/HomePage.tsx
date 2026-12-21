import { useLayoutEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { projects } from "../data/projects";
import { aboutLong, aboutPoints, services, site, stack } from "../data/site";

export function HomePage() {
  const [selectedSlug, setSelectedSlug] = useState(projects[0].slug);
  const selected = useMemo(
    () => projects.find((project) => project.slug === selectedSlug) ?? projects[0],
    [selectedSlug],
  );
  const location = useLocation();

  useLayoutEffect(() => {
    let settleUntil = 0;

    const scrollToHash = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (!id) {
        return;
      }
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById(id)?.scrollIntoView({
        block: "start",
        behavior: reduceMotion ? "auto" : "smooth",
      });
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
    if (!window.matchMedia("(max-width: 760px)").matches) {
      return;
    }
    const stage = document.querySelector(".opening-stage");
    const header = document.querySelector(".site-header");
    if (!stage) {
      return;
    }
    const gap = (header?.getBoundingClientRect().height ?? 0) + 12;
    const rect = stage.getBoundingClientRect();
    const fullyVisible = rect.top >= gap && rect.bottom <= window.innerHeight - 8;
    if (fullyVisible) {
      return;
    }
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: window.scrollY + rect.top - gap,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const moveSelection = (direction: 1 | -1) => {
    const focusedId = document.activeElement instanceof HTMLElement ? document.activeElement.id : "";
    const focusedSlug = focusedId.startsWith("project-choice-")
      ? focusedId.slice("project-choice-".length)
      : selected.slug;
    const index = projects.findIndex((project) => project.slug === focusedSlug);
    const next = projects[(index + direction + projects.length) % projects.length];
    chooseProject(next.slug);
    document.getElementById(`project-choice-${next.slug}`)?.focus();
  };

  return (
    <main>
      <section className="opening" aria-labelledby="hero-title">
        <div className="opening-id">
          <h1 id="hero-title">{site.name}</h1>
          <p className="role">{site.role}</p>
          <p className="opening-lead">{aboutPoints[2]}</p>
        </div>
        <div
          className="opening-names"
          role="list"
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowRight") {
              event.preventDefault();
              moveSelection(1);
            }
            if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
              event.preventDefault();
              moveSelection(-1);
            }
          }}
        >
          {projects.map((project) => {
            const current = project.slug === selected.slug;
            return (
              <div key={project.slug} role="listitem">
                <button
                  id={`project-choice-${project.slug}`}
                  type="button"
                  className={current ? "is-current" : undefined}
                  aria-current={current ? "true" : undefined}
                  onClick={() => chooseProject(project.slug)}
                >
                  {project.name}
                </button>
              </div>
            );
          })}
        </div>
        <div className="opening-stage">
          <figure className="opening-sample">
            <div className="opening-plate">
              <img key={selected.slug} src={selected.cover} alt={selected.coverAlt} />
            </div>
            <figcaption>
              <Link to={`/projects/${selected.slug}`}>{selected.name}</Link>
              <span>{selected.brief}</span>
            </figcaption>
          </figure>
          <div className="opening-action">
            <a className="button" href="#contact">
              Написать
            </a>
            <a href="#projects">Смотреть проекты</a>
          </div>
        </div>
      </section>

      <section className="section about" id="about">
        <h2>Обо мне</h2>
        <ul className="about-points">
          {aboutPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      <section className="section about-more" id="approach" aria-label="Обо мне, подробнее">
        <div className="about-long">
          {aboutLong.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="section" id="services">
        <h2>Услуги</h2>
        <ul className="service-list">
          {services.map((service) => (
            <li key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section stack" id="stack">
        <h2>С чем я работаю</h2>
        <ul className="stack-list">
          {stack.map((item) => (
            <li key={item.name}>
              <img src={item.logo} alt="" />
              <div>
                <h3>{item.name}</h3>
                <p>{item.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section lead-work" id="lead-work">
        <h2>{projects[1].name}</h2>
        <p>{projects[1].summary}</p>
        <div className="lead-shots">
          {projects[1].gallery.slice(1).map((image) => (
            <img key={image.src} src={image.src} alt={image.alt} />
          ))}
        </div>
        <Link className="text-link" to={`/projects/${projects[1].slug}`}>
          Открыть проект
        </Link>
      </section>

      <section className="section" id="projects">
        <h2>Проекты</h2>
        <ul className="project-index">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link to={`/projects/${project.slug}`}>
                <span className="cover-frame">
                  <img src={project.cover} alt="" />
                </span>
                <span>
                  <strong>{project.name}</strong>
                  <em>{project.brief}</em>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section contact" id="contact">
        <h2>Связаться со мной</h2>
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
