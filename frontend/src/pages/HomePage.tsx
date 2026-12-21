import { useLayoutEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { projects } from "../data/projects";
import { aboutLong, aboutPoints, services, site, stack } from "../data/site";

const pathLinks = [
  { href: "#about", label: "Обо мне" },
  { href: "#services", label: "Услуги" },
  { href: "#projects", label: "Проекты" },
  { href: "#contact", label: "Контакты" },
];

export function HomePage() {
  const [selectedSlug, setSelectedSlug] = useState(projects[0].slug);
  const selectedIndex = Math.max(
    0,
    projects.findIndex((project) => project.slug === selectedSlug),
  );
  const selected = projects[selectedIndex] ?? projects[0];
  const facing = projects[(selectedIndex + 1) % projects.length];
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
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelector(".courtyard")?.scrollIntoView({
      block: "start",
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
    document.getElementById(`project-choice-${next.slug}`)?.focus({ preventScroll: true });
  };

  const selectedFacts = useMemo(
    () => `${selected.brief}. ${selected.summary}`,
    [selected.brief, selected.summary],
  );

  return (
    <main>
      <section className="courtyard" aria-labelledby="hero-title">
        <figure className="court-view court-left">
          <div className="court-plate">
            <img key={selected.slug} src={selected.cover} alt={selected.coverAlt} />
          </div>
          <figcaption>
            <Link to={`/projects/${selected.slug}`}>{selected.name}</Link>
            <span>{selected.brief}</span>
          </figcaption>
        </figure>

        <div className="court-path">
          <nav className="court-links" aria-label="Разделы на первом экране">
            {pathLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <h1 id="hero-title">{site.name}</h1>
          <p className="role">{site.role}</p>
          <p className="court-lead">{aboutPoints[2]}</p>
          <p className="court-choice">{selectedFacts}</p>
          <div className="court-action">
            <a className="button" href={site.telegramHref}>
              <span>Написать в Telegram</span>
            </a>
            <a href="#projects">Смотреть проекты</a>
          </div>
        </div>

        <figure className="court-view court-right">
          <button
            className="court-plate court-advance"
            type="button"
            onClick={() => chooseProject(facing.slug)}
          >
            <img key={facing.slug} src={facing.cover} alt={facing.coverAlt} />
          </button>
          <figcaption>
            <Link to={`/projects/${facing.slug}`}>{facing.name}</Link>
            <span>{facing.brief}</span>
          </figcaption>
        </figure>
      </section>

      <section className="section shelf" id="projects">
        <div className="shelf-head">
          <h2>Проекты</h2>
          <p>{projects.length} работ на сайте. Обложка целиком, имя и короткое описание.</p>
        </div>
        <ul
          className="project-shelf"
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
                  id={`project-choice-${project.slug}`}
                  type="button"
                  className={current ? "is-current" : undefined}
                  aria-pressed={current}
                  onClick={() => chooseProject(project.slug)}
                >
                  <span className="cover-frame">
                    <img src={project.cover} alt="" />
                  </span>
                  <strong>{project.name}</strong>
                  <em>{project.brief}</em>
                </button>
                <Link to={`/projects/${project.slug}`}>Открыть проект</Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="section about" id="about">
        <h2>Обо мне</h2>
        <div className="about-board">
          <ul className="about-points">
            {aboutPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <div className="about-long" id="approach">
            {aboutLong.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <h2>Услуги</h2>
        <ul className="service-list">
          {services.map((service) => (
            <li key={service.title}>
              <h3>{service.title}</h3>
              <div>
                <p>{service.text}</p>
                <Link to={`/projects/${service.projectSlug}`}>{service.example}</Link>
              </div>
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
        <div className="lead-copy">
          <h2>{projects[1].name}</h2>
          <p>{projects[1].brief}</p>
          <p>{projects[1].summary}</p>
          <ul className="lead-features">
            {projects[1].features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <Link className="text-link" to={`/projects/${projects[1].slug}`}>
            Открыть проект
          </Link>
        </div>
        <div className="lead-shots">
          {projects[1].gallery.slice(1).map((image) => (
            <img key={image.src} src={image.src} alt={image.alt} />
          ))}
        </div>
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
