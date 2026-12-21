import { Link, useParams } from "react-router-dom";
import { getProject, projects } from "../data/projects";
import { site } from "../data/site";

export function ProjectPage() {
  const { slug } = useParams();
  const project = slug ? getProject(slug) : undefined;

  if (!project) {
    return (
      <main className="section project-missing">
        <h1>Проект не найден</h1>
        <p>Такой карточки нет в текущем портфолио.</p>
        <Link className="text-link" to="/#projects">
          Вернуться к проектам
        </Link>
      </main>
    );
  }

  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const phoneShots = project.gallery.filter((image) => image.src.endsWith(".PNG"));
  const covers = project.gallery.filter((image) => !image.src.endsWith(".PNG"));

  return (
    <main className="project-page">
      <p className="back-link">
        <Link to="/#projects">Все проекты</Link>
      </p>
      <header className="project-head">
        <h1>{project.name}</h1>
        <p>{project.brief}</p>
      </header>
      <div className="project-stage">
        <div className="project-gallery">
          {covers.map((image) => (
            <figure key={image.src} className="project-cover">
              <img src={image.src} alt={image.alt} />
            </figure>
          ))}
        </div>
        <section className="project-copy">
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
        </section>
      </div>
      {phoneShots.length > 0 ? (
        <div className="phone-shots">
          {phoneShots.map((image) => (
            <img key={image.src} src={image.src} alt={image.alt} />
          ))}
        </div>
      ) : null}
      <nav className="project-pager" aria-label="Соседние проекты">
        <Link to={`/projects/${previous.slug}`}>Предыдущий: {previous.name}</Link>
        <Link to={`/projects/${next.slug}`}>Следующий: {next.name}</Link>
      </nav>
    </main>
  );
}
