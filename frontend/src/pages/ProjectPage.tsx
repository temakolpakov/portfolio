import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { WorkReel } from "../components/WorkReel";
import { getProject, projectKind, projectShots, projects } from "../data/projects";
import { site } from "../data/site";

export function ProjectPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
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
  return (
    <main className="project-page">
      <p className="back-link">
        <Link to="/#works" viewTransition>
          Все работы
        </Link>
      </p>

      <article className="record">
        <p className="stage-kind">{projectKind(project)}</p>
        <h1>{project.name}</h1>
        <p className="stage-brief">{project.brief}</p>
        <p>{project.summary}</p>
        <h2>Возможности</h2>
        <ul className="feature-list">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <a className="action" href={site.telegramHref}>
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

      <section className="band" aria-labelledby="other-works">
        <h2 id="other-works">Другие работы</h2>
        <WorkReel
          items={projects}
          selectedSlug={project.slug}
          onSelect={(nextSlug) => navigate(`/projects/${nextSlug}`)}
          onOpen={(nextSlug) => navigate(`/projects/${nextSlug}`)}
          label="Другие работы"
        />
      </section>

      <nav className="project-pager" aria-label="Соседние проекты">
        <Link to={`/projects/${previous.slug}`} viewTransition>
          {previous.name}
        </Link>
        <Link to={`/projects/${next.slug}`} viewTransition>
          {next.name}
        </Link>
      </nav>
    </main>
  );
}
