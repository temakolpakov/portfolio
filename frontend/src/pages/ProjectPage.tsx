import { Link, useParams } from "react-router-dom";
import { Disc } from "../components/Disc";
import { stoneFor, stones } from "../data/path";
import { projectKind, projectShots } from "../data/projects";
import { site } from "../data/site";

export function ProjectPage() {
  const { slug } = useParams();
  const stone = slug ? stoneFor(slug) : undefined;

  if (!stone) {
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

  const { project } = stone;
  const index = stones.indexOf(stone);
  const next = stones[(index + 1) % stones.length];
  const previous = stones[(index - 1 + stones.length) % stones.length];
  const shots = projectShots(project);

  return (
    <main className="project" key={project.slug}>
      <article className="project-hero">
        <Disc stone={stone} eager className="project-disc" />
        <div className="project-text">
          <h1>{project.name}</h1>
          <p className="project-kind">
            {projectKind(project)} · {index + 1} из {stones.length}
          </p>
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
            <Link className="pill pill-soft" to={`/#work-${project.slug}`}>
              Все работы
            </Link>
          </div>
        </div>
      </article>

      {shots.length ? (
        <section className="project-shots" aria-label="Экраны проекта">
          {shots.map((shot) => (
            <img key={shot.src} src={shot.src} alt={shot.alt} width={828} height={1792} />
          ))}
        </section>
      ) : null}

      <nav className="onward" aria-label="Дальше по работам">
        <Link className="onward-next" to={`/projects/${next.project.slug}`}>
          <Disc stone={next} decorative className="onward-disc" />
          <span className="onward-text">
            <span className="onward-hint">Дальше</span>
            <span className="onward-name">{next.project.name}</span>
          </span>
        </Link>
        <Link className="onward-back" to={`/projects/${previous.project.slug}`}>
          Назад: {previous.project.name}
        </Link>
      </nav>

      <nav className="beads" aria-label="Все работы по порядку">
        <ol>
          {stones.map((item) => (
            <li key={item.project.slug}>
              <Link
                to={`/projects/${item.project.slug}`}
                aria-current={item === stone ? "page" : undefined}
                aria-label={item.project.name}
                title={item.project.name}
              >
                <img
                  src={item.project.cover}
                  alt=""
                  loading="lazy"
                  width={64}
                  height={64}
                  style={{ padding: item.inset, background: item.ground, objectFit: item.inset ? "contain" : "cover" }}
                />
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </main>
  );
}
