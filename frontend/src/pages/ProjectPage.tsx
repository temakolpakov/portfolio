import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "../components/Icons";
import { getProject, projectKind, projectShots, projects } from "../data/projects";
import { site } from "../data/site";

export function ProjectPage() {
  const { slug } = useParams();
  const project = slug ? getProject(slug) : undefined;

  if (!project) {
    return (
      <main className="magazine">
        <section className="spread spread-stone">
          <div className="spread-inner missing-story">
            <h1 className="display-lg">История не найдена</h1>
            <p className="short-caption">Такого проекта нет в текущем выпуске портфолио.</p>
            <Link className="pill pill-cobalt" to="/">
              Вернуться на главную
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const index = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const shots = projectShots(project);
  const isCasher = project.slug === "casher";

  return (
    <main className="magazine">
      <section className="spread spread-stone article-head-spread">
        <div className="spread-inner">
          <Link className="back-editorial" to="/#stories">
            <ArrowLeft />
            <span>Ко всем историям</span>
          </Link>

          <div className={shots.length > 0 ? "article-hero-grid article-hero-wide" : "article-hero-grid"}>
            <div className="article-hero-main">
              <h1 className="article-title">{project.name}</h1>
              <p className="article-summary">{project.summary}</p>
              <div className="article-hero-actions">
                <a
                  className="pill pill-cobalt"
                  href={site.telegramHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Обсудить похожий проект</span>
                  <ArrowRight />
                </a>
                <span className="kind-chip">{projectKind(project)}</span>
              </div>
            </div>

            {shots.length === 0 ? (
              <figure className={isCasher ? "article-plate article-plate-cobalt" : "article-plate"}>
                <img
                  src={project.cover}
                  alt={project.coverAlt}
                  className={isCasher ? "article-plate-casher" : undefined}
                />
              </figure>
            ) : null}
          </div>
        </div>
      </section>

      {shots.length > 0 ? (
        <section className="spread spread-plum article-screens-spread" aria-label="Экраны проекта">
          <div className="spread-inner article-screens-grid">
            <div className="article-screens-note">
              <h2 className="display-md display-on-dark">Живые экраны Telegram</h2>
              <p className="lead-on-dark">
                Интерфейс бота без обрезки: подтверждение записи на тренировку и список созданных игр.
              </p>
            </div>
            <div className="volleyball-screens">
              {shots.map((shot, idx) => (
                <figure
                  key={shot.src}
                  className={idx === 0 ? "screen-plate screen-plate-lead" : "screen-plate screen-plate-offset"}
                >
                  <img src={shot.src} alt={shot.alt} />
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="spread spread-linen" aria-labelledby="features-heading">
        <div className="spread-inner article-details-grid">
          <div className="article-details-aside">
            <h2 id="features-heading" className="display-md">
              Что реализовано
            </h2>
            <p className="short-caption">{project.brief}</p>
          </div>

          <ul className="article-features-list">
            {project.features.map((feature) => (
              <li key={feature} className="article-feature-item">
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="spread spread-stone" aria-label="Переход к соседним проектам">
        <div className="spread-inner">
          <div className="article-cta-band">
            <div>
              <h2 className="display-md">Нужен похожий проект?</h2>
              <p className="short-caption">
                Напишите в Telegram ({site.telegramLabel}) или на {site.email}.
              </p>
            </div>
            <a
              className="pill pill-cobalt"
              href={site.telegramHref}
              target="_blank"
              rel="noreferrer"
            >
              <span>Написать в Telegram</span>
              <ArrowRight />
            </a>
          </div>

          <nav className="story-pager" aria-label="Соседние истории">
            <Link className="story-pager-link" to={`/projects/${previous.slug}`}>
              <span className="story-pager-dir">
                <ArrowLeft />
                <span>Предыдущая история</span>
              </span>
              <span className="story-pager-name">{previous.name}</span>
            </Link>

            <Link className="story-pager-link story-pager-next" to={`/projects/${next.slug}`}>
              <span className="story-pager-dir">
                <span>Следующая история</span>
                <ArrowRight />
              </span>
              <span className="story-pager-name">{next.name}</span>
            </Link>
          </nav>
        </div>
      </section>
    </main>
  );
}
