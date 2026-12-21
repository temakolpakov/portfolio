import { Link, useParams } from "react-router-dom";
import { ProjectMedallion } from "../components/ProjectMedallion";
import {
  getProject,
  nearbyLabel,
  nearestProjects,
  projectKind,
  projectShots,
  projects,
} from "../data/projects";
import { site } from "../data/site";

function BackArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M12.5 8H3.5M3.5 8L7.25 4.25M3.5 8L7.25 11.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ForwardArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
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

export function ProjectPage() {
  const { slug } = useParams();
  const project = slug ? getProject(slug) : undefined;

  if (!project) {
    return (
      <main className="project-page project-page--missing">
        <div className="missing-state">
          <h1>Проект не найден</h1>
          <p>Такой работы нет в текущем портфолио.</p>
          <Link className="pill-button pill-button--primary" to="/#works">
            Вернуться к проектам
          </Link>
        </div>
      </main>
    );
  }

  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const shots = projectShots(project);

  const sameKind = nearestProjects(project.slug, 4);
  const related =
    sameKind.length > 0
      ? sameKind
      : projects.filter((item) => item.slug !== project.slug).slice(0, 4);
  const relatedTitle = sameKind.length > 0 ? nearbyLabel(project) : "Другие проекты";

  const showBrief =
    project.brief.trim().toLowerCase() !== project.summary.trim().toLowerCase() &&
    project.brief.includes(".");

  return (
    <main className="project-page">
      <div className="project-top">
        <Link className="back-pill" to="/#works">
          <BackArrowIcon />
          <span>Все проекты</span>
        </Link>
      </div>

      <article className="project-hero">
        <div className="project-hero__media">
          <ProjectMedallion project={project} size="lg" />
        </div>

        <div className="project-hero__content">
          <p className="project-hero__meta">
            <span className="kind-badge">{projectKind(project)}</span>
            <span className="project-hero__count">
              {index + 1} из {projects.length}
            </span>
          </p>

          <h1 className="project-hero__title">{project.name}</h1>

          <p className="project-hero__summary">{project.summary}</p>
          {showBrief ? <p className="project-hero__brief">{project.brief}</p> : null}

          <ul className="feature-cloud" aria-label="Возможности проекта">
            {project.features.map((feature) => (
              <li key={feature} className="feature-pill">
                {feature}
              </li>
            ))}
          </ul>

          <div className="project-hero__actions">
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
        </div>
      </article>

      {shots.length > 0 ? (
        <section className="shots-showcase" aria-label="Экраны проекта">
          <div className="shots-showcase__grid">
            {shots.map((shot, shotIndex) => (
              <figure
                key={shot.src}
                className={
                  shotIndex % 2 === 1
                    ? "phone-shot phone-shot--offset"
                    : "phone-shot"
                }
              >
                <div className="phone-shot__frame">
                  <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" />
                </div>
                <figcaption className="phone-shot__caption">{shot.alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <nav className="project-pager" aria-label="Соседние проекты">
        <Link className="pager-capsule" to={`/projects/${previous.slug}`}>
          <BackArrowIcon />
          <ProjectMedallion project={previous} size="sm" decorative />
          <span className="pager-capsule__text">
            <span className="pager-capsule__label">Назад</span>
            <span className="pager-capsule__name">{previous.name}</span>
          </span>
        </Link>

        <Link className="pager-capsule pager-capsule--next" to={`/projects/${next.slug}`}>
          <span className="pager-capsule__text pager-capsule__text--right">
            <span className="pager-capsule__label">Дальше</span>
            <span className="pager-capsule__name">{next.name}</span>
          </span>
          <ProjectMedallion project={next} size="sm" decorative />
          <ForwardArrowIcon />
        </Link>
      </nav>

      <section className="related-section" aria-labelledby="related-title">
        <h2 id="related-title" className="related-section__title">
          {relatedTitle}
        </h2>
        <ul className="capsule-cloud capsule-cloud--compact">
          {related.map((item) => (
            <li key={item.slug} className="capsule-cloud__item">
              <Link className="project-capsule project-capsule--compact" to={`/projects/${item.slug}`}>
                <ProjectMedallion project={item} size="sm" decorative />
                <span className="project-capsule__name">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
