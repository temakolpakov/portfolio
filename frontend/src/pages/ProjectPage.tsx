import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { getProject, projectKind, projectShots, projects } from "../data/projects";
import { site } from "../data/site";

export function ProjectPage() {
  const { slug } = useParams();
  const project = slug ? getProject(slug) : undefined;

  useEffect(() => {
    if (project) {
      sessionStorage.setItem("portfolio-selected", project.slug);
    }
  }, [project]);

  if (!project) {
    return (
      <main className="band missing">
        <h1>Проект не найден</h1>
        <p>Такой работы нет в текущем портфолио.</p>
        <Link className="text-link" to="/#works">
          Вернуться к работам
        </Link>
      </main>
    );
  }

  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const shots = projectShots(project);
  const others = projects.filter((item) => item.slug !== project.slug);

  return (
    <main className="project-page">
      <p className="back-link">
        <Link to="/#works">Все работы</Link>
      </p>

      <article className="issue issue-page">
        <p className="issue-kind">{projectKind(project)}</p>
        <h1>{project.name}</h1>
        <p className="issue-brief">{project.brief}</p>
        <p>{project.summary}</p>
        <h2>Возможности</h2>
        <ul>
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <a className="button" href={site.telegramHref}>
          Написать в Telegram
        </a>
      </article>

      {shots.length > 0 ? (
        <section className="project-shots" aria-label="Экраны проекта">
          <div className="shots">
            {shots.map((image) => (
              <img key={image.src} src={image.src} alt={image.alt} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="catalog" aria-labelledby="other-works">
        <div className="catalog-bar">
          <h2 id="other-works">Другие работы</h2>
        </div>
        <ul className="slip-grid">
          {others.map((item) => (
            <li key={item.slug}>
              <Link to={`/projects/${item.slug}`}>
                <span className="slip-name">{item.name}</span>
                <span className="slip-brief">{item.brief}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <nav className="project-pager" aria-label="Соседние проекты">
        <Link to={`/projects/${previous.slug}`}>Предыдущий: {previous.name}</Link>
        <Link to={`/projects/${next.slug}`}>Следующий: {next.name}</Link>
      </nav>
    </main>
  );
}
