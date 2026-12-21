import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ProjectMedallion } from "../components/ProjectMedallion";
import { getProject, projectKind, projects, type Project } from "../data/projects";
import { services, site, stack } from "../data/site";

const filterOptions = [
  { id: "all", label: "Все 15" },
  { id: "Бот", label: "Боты" },
  { id: "Бекенд", label: "Бекенд" },
  { id: "Система", label: "Системы" },
  { id: "Админ-панель", label: "Админ-панели" },
] as const;

type FilterId = (typeof filterOptions)[number]["id"];

function ArrowIcon() {
  return (
    <svg
      className="icon-arrow"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.5 8H12.5M12.5 8L8.75 4.25M12.5 8L8.75 11.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg
      className="icon-contact"
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20.6 4.4L3.4 11.1C2.6 11.4 2.6 12.5 3.4 12.8L7.8 14.3L17.4 8.2C17.8 7.9 18.2 8.4 17.8 8.8L10.3 15.7L10 20.1C10 20.7 10.7 21 11.2 20.6L13.7 18.2L17.9 21.2C18.6 21.7 19.5 21.3 19.7 20.5L22 5.6C22.2 4.7 21.4 4.1 20.6 4.4Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      className="icon-contact"
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="3.5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M4.5 7.5L12 13L19.5 7.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HomePage() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [previewProject, setPreviewProject] = useState<Project | null>(null);
  const location = useLocation();

  const visibleProjects = useMemo(() => {
    if (activeFilter === "all") {
      return projects;
    }
    return projects.filter((project) => projectKind(project) === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const id = location.hash.replace(/^#/, "");
    if (!id) {
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "auto", block: "start" });
    }
  }, [location.hash, location.pathname]);

  return (
    <main className="home-page">
      <section className="hero" aria-labelledby="hero-title">
        <h1 id="hero-title" className="hero__title">
          {site.name}
        </h1>
        <p className="hero__lead">
          Пишу на Python — создаю Telegram-ботов, backend и админ-панели.
        </p>
        <p className="hero__meta">6 лет опыта · более 50 проектов</p>
        <div className="hero__actions">
          <a
            className="pill-button pill-button--primary"
            href={site.telegramHref}
            target="_blank"
            rel="noreferrer"
          >
            Написать в Telegram
          </a>
          <a className="quiet-link" href={site.emailHref}>
            {site.email}
          </a>
        </div>
      </section>

      <section className="works-section" id="works" aria-label="Проекты">
        <div className="works-controls">
          <div className="filter-bar" role="group" aria-label="Фильтр проектов по типу">
            {filterOptions.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  className={isActive ? "filter-pill is-active" : "filter-pill"}
                  aria-pressed={isActive}
                  onClick={() => {
                    setActiveFilter(option.id);
                    setPreviewProject(null);
                  }}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <p
            className={previewProject ? "works-whisper is-visible" : "works-whisper"}
            aria-live="polite"
          >
            {previewProject ? (
              <>
                <span className="works-whisper__name">{previewProject.name}</span>
                <span className="works-whisper__sep" aria-hidden="true">
                  —
                </span>
                <span>{previewProject.summary}</span>
              </>
            ) : (
              "\u00A0"
            )}
          </p>
        </div>

        <ul className="capsule-cloud">
          {visibleProjects.map((project) => (
            <li key={project.slug} className="capsule-cloud__item">
              <Link
                className="project-capsule"
                to={`/projects/${project.slug}`}
                onMouseEnter={() => setPreviewProject(project)}
                onMouseLeave={() => setPreviewProject((prev) => (prev?.slug === project.slug ? null : prev))}
                onFocus={() => setPreviewProject(project)}
                onBlur={() => setPreviewProject((prev) => (prev?.slug === project.slug ? null : prev))}
              >
                <ProjectMedallion project={project} size="md" decorative />
                <span className="project-capsule__body">
                  <span className="project-capsule__name">{project.name}</span>
                  <span className="project-capsule__kind">{projectKind(project)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="services-section" id="services" aria-labelledby="services-title">
        <h2 id="services-title" className="section-title">
          Услуги
        </h2>

        <ul className="service-ribbons">
          {services.map((service) => {
            const exampleProject = getProject(service.projectSlug);
            return (
              <li key={service.title} className="service-ribbon">
                <div className="service-ribbon__copy">
                  <h3 className="service-ribbon__title">{service.title}</h3>
                  <p className="service-ribbon__text">{service.text}</p>
                </div>
                {exampleProject ? (
                  <Link
                    className="service-ribbon__example"
                    to={`/projects/${exampleProject.slug}`}
                  >
                    <ProjectMedallion project={exampleProject} size="sm" decorative />
                    <span>{service.example}</span>
                    <ArrowIcon />
                  </Link>
                ) : null}
              </li>
            );
          })}
        </ul>

        <ul className="stack-ribbon" aria-label="Технологии">
          {stack.map((item) => (
            <li key={item.name} className="stack-chip">
              {item.name}
            </li>
          ))}
        </ul>
      </section>

      <section className="contact-section" id="contact" aria-labelledby="contact-title">
        <div className="contact-sanctuary">
          <h2 id="contact-title" className="contact-sanctuary__title">
            Связаться со мной
          </h2>
          <p className="contact-sanctuary__lead">
            Расскажите о задаче в Telegram или на почту — обсудим детали и сроки.
          </p>
          <a
            className="pill-button pill-button--primary pill-button--large"
            href={site.telegramHref}
            target="_blank"
            rel="noreferrer"
          >
            Написать в Telegram
          </a>

          <div className="contact-links">
            <a
              className="contact-pill"
              href={site.telegramHref}
              target="_blank"
              rel="noreferrer"
            >
              <TelegramIcon />
              <span>{site.telegramLabel}</span>
            </a>
            <a className="contact-pill" href={site.emailHref}>
              <MailIcon />
              <span>{site.email}</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
