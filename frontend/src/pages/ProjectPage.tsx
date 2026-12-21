import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { getProject, nearestProjects, projectKind, projectShots, projects } from "../data/projects";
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
        <p>Такой карточки нет в текущем портфолио.</p>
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
  const nearest = [
    ...nearestProjects(project.slug, projects.length),
    ...projects.filter(
      (item) => item.slug !== project.slug && projectKind(item) !== projectKind(project),
    ),
  ];

  return (
    <main className="project-page">
      <p className="back-link">
        <Link to="/#works">Все работы</Link>
      </p>
      <div className="project-field">
        <article className="record record-page">
          <h1>{project.name}</h1>
          <p>{projectKind(project)}</p>
          <p className="record-brief">{project.brief}</p>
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

        <div className="project-side">
          {shots.length > 0 ? (
            <section className="project-shots" aria-label="Экраны проекта">
              <div className="shots">
                {shots.map((image) => (
                  <img key={image.src} src={image.src} alt={image.alt} />
                ))}
              </div>
            </section>
          ) : null}

          <section className="project-near">
            <h2>Другие работы</h2>
            <ul>
              {nearest.map((item) => (
                <li key={item.slug}>
                  <Link to={`/projects/${item.slug}`}>{item.name}</Link>
                  <span>{item.brief}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <nav className="project-pager" aria-label="Соседние проекты">
        <Link to={`/projects/${previous.slug}`}>Предыдущий: {previous.name}</Link>
        <Link to={`/projects/${next.slug}`}>Следующий: {next.name}</Link>
      </nav>
    </main>
  );
}
