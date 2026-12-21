import { Link, useParams } from "react-router-dom";
import { Cover } from "../components/Cover";
import { getProject, projectKind, projectShots, projects } from "../data/projects";
import { site } from "../data/site";

export function ProjectPage() {
  const { slug } = useParams();
  const project = slug ? getProject(slug) : undefined;

  if (!project) {
    return (
      <main className="lost">
        <h1>Проект не найден</h1>
        <p>Такой работы нет в портфолио.</p>
        <Link className="pill pill-soft" to="/#works">
          Все работы
        </Link>
      </main>
    );
  }

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const shots = projectShots(project);
  const others = projects.filter((item) => item.slug !== project.slug);

  return (
    <main className="project" key={project.slug}>
      <p className="back-link">
        <Link to="/#works">Все работы</Link>
      </p>

      <article className="project-hero">
        <Cover project={project} eager className="project-cover" />
        <div className="project-text">
          <h1>{project.name}</h1>
          <p className="project-kind">{projectKind(project)}</p>
          <p className="project-summary">{project.summary}</p>
          <ul className="project-features" aria-label="Что умеет">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <div className="project-actions">
            <a className="pill pill-primary" href={site.telegramHref}>
              Написать в Telegram
            </a>
            <Link className="pill pill-soft" to="/#works">
              Все работы
            </Link>
          </div>
        </div>
      </article>

      {shots.length > 0 ? (
        <section className="project-shots" aria-label="Экраны проекта">
          {shots.map((shot) => (
            <img key={shot.src} src={shot.src} alt={shot.alt} width={828} height={1792} />
          ))}
        </section>
      ) : null}

      <nav className="onward" aria-label="Соседние проекты">
        <Link className="onward-next" to={`/projects/${next.slug}`}>
          <Cover project={next} decorative />
          <span>
            <span className="onward-hint">Дальше</span>
            <span className="onward-name">{next.name}</span>
          </span>
        </Link>
        <Link className="onward-back" to={`/projects/${previous.slug}`}>
          Назад: {previous.name}
        </Link>
      </nav>

      <section className="other-works" aria-labelledby="other-works">
        <h2 id="other-works">Другие работы</h2>
        <ol className="work-list">
          {others.map((item) => (
            <li key={item.slug}>
              <Link className="work" to={`/projects/${item.slug}`}>
                <Cover project={item} decorative />
                <span className="work-copy">
                  <span className="work-name">{item.name}</span>
                  <span className="work-kind">{projectKind(item)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
