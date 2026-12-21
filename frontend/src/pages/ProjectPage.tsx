import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Cover } from "../components/Cover";
import { TelegramLink } from "../components/TelegramLink";
import { getProject, projects } from "../data/projects";
import { site } from "../data/site";

export function ProjectPage() {
  const { slug } = useParams();
  const project = slug ? getProject(slug) : undefined;

  useEffect(() => {
    document.title = `${project?.name ?? "Проект не найден"} — ${site.name}`;
    return () => { document.title = site.name; };
  }, [project]);

  if (!project) {
    return (
      <main className="missing">
        <h1>Проект не найден</h1>
        <Link className="pill" to="/">Все проекты</Link>
      </main>
    );
  }

  const index = projects.indexOf(project);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="project-page">
      <article className="project">
        <div className="description">
          <Link className="return" to={`/#work-${project.slug}`}>← Все проекты</Link>
          <h1>{project.name}</h1>
          <p>{project.summary}</p>
          <ul>
            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
          <TelegramLink />
        </div>
        {project.gallery.length ? (
          <div className="shots">
            {project.gallery.map((shot) => <img key={shot.src} src={shot.src} alt={shot.alt} />)}
          </div>
        ) : (
          <Cover project={project} />
        )}
      </article>
      <nav className="pager" aria-label="Соседние проекты">
        <Link to={`/projects/${previous.slug}`}>
          <small>← Предыдущий</small>{previous.name}
        </Link>
        <Link to={`/projects/${next.slug}`}>
          <small>Следующий →</small>{next.name}
        </Link>
      </nav>
    </main>
  );
}
