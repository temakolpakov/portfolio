import type { CSSProperties } from "react";
import { useParams } from "react-router-dom";
import { Arcs } from "../components/Arcs";
import { Cover } from "../components/Cover";
import { SiteFooter } from "../components/SiteFooter";
import { SoftLink } from "../components/SoftLink";
import { workFor, works } from "../data/orbit";
import { projectKind, projectShots } from "../data/projects";
import { site } from "../data/site";

export function ProjectPage() {
  const { slug } = useParams();
  const work = workFor(slug);

  if (!work) {
    return (
      <main className="lost">
        <h1>Проект не найден</h1>
        <p>Такой работы нет в портфолио.</p>
        <SoftLink className="pill pill-soft" to="/#works">
          Все работы
        </SoftLink>
      </main>
    );
  }

  const { project } = work;
  const index = works.indexOf(work);
  const next = works[(index + 1) % works.length];
  const previous = works[(index - 1 + works.length) % works.length];
  const shots = projectShots(project);

  return (
    <main className="project" key={project.slug}>
      <div className="project-stage">
        <Arcs left={34} right={34} />
        <span className="lens" style={{ "--tone": work.tone } as CSSProperties}>
          <Cover work={work} eager className="lens-face is-on" />
        </span>
      </div>

      <article className="project-text">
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
          <SoftLink className="pill pill-soft" to={`/#work-${project.slug}`}>
            Все работы
          </SoftLink>
        </div>
      </article>

      {shots.length ? (
        <section className="project-shots" aria-label="Экраны проекта">
          {shots.map((shot) => (
            <img key={shot.src} src={shot.src} alt={shot.alt} width={828} height={1792} />
          ))}
        </section>
      ) : null}

      <nav className="neighbors" aria-label="Соседние работы">
        <SoftLink className="neighbor is-prev" to={`/projects/${previous.project.slug}`}>
          <Cover work={previous} decorative />
          <span className="neighbor-text">
            <span className="neighbor-hint">Назад</span>
            <span className="neighbor-name">{previous.project.name}</span>
          </span>
        </SoftLink>
        <SoftLink className="neighbor is-next" to={`/projects/${next.project.slug}`}>
          <Cover work={next} decorative />
          <span className="neighbor-text">
            <span className="neighbor-hint">Дальше</span>
            <span className="neighbor-name">{next.project.name}</span>
          </span>
        </SoftLink>
      </nav>

      <SiteFooter />
    </main>
  );
}
