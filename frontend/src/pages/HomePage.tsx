import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckIcon, CopyIcon } from "../components/Icons";
import { getProject, projectKind, projectShots, projects, type Project } from "../data/projects";
import { services, site, stack } from "../data/site";

type ArchiveFilter = "remaining" | "all" | "Бот" | "Бекенд" | "Админ-панель" | "Система";

const featuredSlugs = new Set([
  "casher",
  "volleyball",
  "krok",
  "mts",
  "sber",
  "dreamers",
  "2x2",
  "content-panel",
]);

const archiveFilters: { id: ArchiveFilter; label: string }[] = [
  { id: "remaining", label: "Ещё 7" },
  { id: "all", label: "Все 15" },
  { id: "Бот", label: "Боты" },
  { id: "Бекенд", label: "Бекенд" },
  { id: "Админ-панель", label: "Админ-панели" },
  { id: "Система", label: "Системы" },
];

function mustProject(slug: string): Project {
  const found = getProject(slug);
  if (!found) {
    throw new Error(`Missing project: ${slug}`);
  }
  return found;
}

function archiveCaption(project: Project): string {
  const norm = (value: string) => value.toLowerCase().replace(/[.!?,]+$/g, "").trim();
  if (norm(project.summary) === norm(project.name)) {
    return project.features.slice(0, 2).join(" · ");
  }
  return project.summary;
}

export function HomePage() {
  const [archiveFilter, setArchiveFilter] = useState<ArchiveFilter>("remaining");
  const [copied, setCopied] = useState(false);

  const casher = mustProject("casher");
  const volleyball = mustProject("volleyball");
  const krok = mustProject("krok");
  const mts = mustProject("mts");
  const sber = mustProject("sber");
  const dreamers = mustProject("dreamers");
  const twoByTwo = mustProject("2x2");
  const contentPanel = mustProject("content-panel");

  const volleyballShots = projectShots(volleyball);

  const archiveItems =
    archiveFilter === "remaining"
      ? projects.filter((project) => !featuredSlugs.has(project.slug))
      : archiveFilter === "all"
        ? projects
        : projects.filter((project) => projectKind(project) === archiveFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = site.emailHref;
    }
  };

  return (
    <main className="magazine">
      <section className="spread spread-cover" aria-labelledby="cover-title">
        <div className="spread-inner cover-grid">
          <div className="cover-headline-wrap">
            <h1 id="cover-title" className="cover-title">
              Backend на Python и Telegram-боты
            </h1>
          </div>

          <div className="cover-lead">
            <p className="cover-caption">
              Артём Колпаков — программист с 6-летним опытом и более 50 проектами. Создаю ботов, серверную часть и
              админ-панели.
            </p>
            <div className="cover-actions">
              <a
                className="pill pill-cobalt"
                href={site.telegramHref}
                target="_blank"
                rel="noreferrer"
              >
                Написать в Telegram
              </a>
              <a className="editorial-link" href="#stories">
                <span>Читать выпуск</span>
                <ArrowRight />
              </a>
            </div>
          </div>

          <article className="cover-feature">
            <Link className="cover-feature-card" to={`/projects/${casher.slug}`}>
              <div className="cover-feature-head">
                <h2 className="cover-feature-title">{casher.name}</h2>
                <img
                  className="casher-emblem"
                  src={casher.cover}
                  alt={casher.coverAlt}
                  width="59"
                  height="58"
                />
              </div>
              <p className="cover-feature-caption">
                Бекенд и админ-панель для бренда одежды: интеграции с МойСклад, СДЭК, Почтой России и amoCRM.
              </p>
              <div className="story-foot story-foot-on-cobalt">
                <span className="editorial-link editorial-link-on-cobalt">
                  <span>Открыть историю</span>
                  <ArrowRight />
                </span>
                <span className="kind-chip kind-chip-on-cobalt">{projectKind(casher)}</span>
              </div>
            </Link>
          </article>
        </div>
      </section>

      <section className="spread spread-plum" id="stories" aria-labelledby="volleyball-title">
        <div className="spread-inner volleyball-grid">
          <div className="volleyball-copy">
            <h2 id="volleyball-title" className="display-lg display-on-dark">
              {volleyball.name}
            </h2>
            <p className="lead-on-dark">
              {volleyball.summary} Запись, оплата, просмотр расписания и отмена — всё внутри Telegram.
            </p>
            <div className="volleyball-actions">
              <Link className="pill pill-paper" to={`/projects/${volleyball.slug}`}>
                <span>Открыть историю</span>
                <ArrowRight />
              </Link>
              <span className="kind-chip kind-chip-on-plum">{projectKind(volleyball)}</span>
            </div>
          </div>

          <div className="volleyball-screens">
            {volleyballShots.map((shot, idx) => (
              <figure
                key={shot.src}
                className={idx === 0 ? "screen-plate screen-plate-lead" : "screen-plate screen-plate-offset"}
              >
                <img src={shot.src} alt={shot.alt} loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="spread spread-stone" aria-label="Ключевые проекты">
        <div className="spread-inner folio-stack">
          <div className="folio-row folio-row-7-4">
            <article className="story-block story-krok">
              <Link className="story-card-open" to={`/projects/${krok.slug}`}>
                <figure className="story-media story-media-square">
                  <img src={krok.cover} alt={krok.coverAlt} loading="lazy" />
                </figure>
                <div className="story-text">
                  <h2 className="display-md">{krok.name}</h2>
                  <p className="short-caption">{krok.summary}</p>
                  <div className="story-foot">
                    <span className="editorial-link">
                      <span>Подробнее</span>
                      <ArrowRight />
                    </span>
                    <span className="kind-chip">{projectKind(krok)}</span>
                  </div>
                </div>
              </Link>
            </article>

            <article className="story-block story-mts">
              <Link className="story-card-open story-card-column" to={`/projects/${mts.slug}`}>
                <div className="mts-head">
                  <h2 className="display-md">{mts.name}</h2>
                  <img className="brand-stamp" src={mts.cover} alt={mts.coverAlt} loading="lazy" />
                </div>
                <p className="short-caption">
                  Бекенд для именных новогодних поздравлений детям и просмотра своего ролика.
                </p>
                <div className="story-foot">
                  <span className="editorial-link">
                    <span>Подробнее</span>
                    <ArrowRight />
                  </span>
                  <span className="kind-chip">{projectKind(mts)}</span>
                </div>
              </Link>
            </article>
          </div>

          <div className="folio-row folio-row-4-7">
            <article className="story-block story-sber">
              <Link className="story-card-open story-card-column" to={`/projects/${sber.slug}`}>
                <h2 className="display-md">{sber.name}</h2>
                <p className="short-caption">
                  Новости компании, поощрение за активность и рейтинг достижений для сплочения коллектива.
                </p>
                <div className="story-foot">
                  <span className="editorial-link">
                    <span>Подробнее</span>
                    <ArrowRight />
                  </span>
                  <span className="kind-chip">{projectKind(sber)}</span>
                </div>
              </Link>
            </article>

            <article className="story-block story-dreamers">
              <Link className="story-card-open story-card-feature" to={`/projects/${dreamers.slug}`}>
                <figure className="story-media story-media-dreamers">
                  <img src={dreamers.cover} alt={dreamers.coverAlt} loading="lazy" />
                </figure>
                <div className="story-text">
                  <h2 className="display-md">{dreamers.name}</h2>
                  <p className="short-caption">{dreamers.summary}</p>
                  <div className="story-foot">
                    <span className="editorial-link">
                      <span>Подробнее</span>
                      <ArrowRight />
                    </span>
                    <span className="kind-chip">{projectKind(dreamers)}</span>
                  </div>
                </div>
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="spread spread-linen" id="services" aria-labelledby="services-title">
        <div className="spread-inner">
          <div className="services-grid">
            <div className="services-intro">
              <h2 id="services-title" className="display-lg">
                Чем могу помочь
              </h2>
              <p className="short-caption">
                Беру разработку под ключ — от архитектуры и базы данных до запуска.
              </p>
            </div>

            <ul className="services-editorial-list">
              {services.map((service) => (
                <li key={service.title} className="service-row">
                  <div className="service-row-body">
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-text">{service.text}</p>
                  </div>
                  <Link className="editorial-link service-example" to={`/projects/${service.projectSlug}`}>
                    <span>{service.example}</span>
                    <ArrowRight />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="about-divider" />

          <div className="about-grid" id="about">
            <div className="about-statement">
              <h2 className="display-md">6 лет опыта и более 50 проектов разной сложности</h2>
              <p className="about-copy">
                Меня зовут Артём Колпаков. Пишу на Python: делаю Telegram-ботов, backend и админ-панели. Отвечаю за
                надёжность, понятную архитектуру и доведение до продакшена.
              </p>
            </div>

            <div className="stack-colophon" aria-label="Стек технологий">
              <h3 className="stack-heading">Инструменты</h3>
              <ul className="stack-list">
                {stack.map((item) => (
                  <li key={item.name} className="stack-item">
                    <span className="stack-name">{item.name}</span>
                    <span className="stack-note">{item.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="spread spread-stone" id="archive" aria-labelledby="archive-title">
        <div className="spread-inner">
          <div className="folio-row folio-row-7-4 duo-second-act">
            <article className="story-block story-2x2">
              <Link className="story-card-open" to={`/projects/${twoByTwo.slug}`}>
                <figure className="story-media story-media-square">
                  <img src={twoByTwo.cover} alt={twoByTwo.coverAlt} loading="lazy" />
                </figure>
                <div className="story-text">
                  <h2 className="display-md">{twoByTwo.name}</h2>
                  <p className="short-caption">
                    Развлекательные тесты, рейтинги и личные результаты для вовлечения аудитории.
                  </p>
                  <div className="story-foot">
                    <span className="editorial-link">
                      <span>Подробнее</span>
                      <ArrowRight />
                    </span>
                    <span className="kind-chip">{projectKind(twoByTwo)}</span>
                  </div>
                </div>
              </Link>
            </article>

            <article className="story-block story-panel">
              <Link className="story-card-open story-card-column" to={`/projects/${contentPanel.slug}`}>
                <h2 className="display-md">{contentPanel.name}</h2>
                <p className="short-caption">
                  Статистика, управление публикациями и пользователями в одном окне.
                </p>
                <div className="story-foot">
                  <span className="editorial-link">
                    <span>Подробнее</span>
                    <ArrowRight />
                  </span>
                  <span className="kind-chip">{projectKind(contentPanel)}</span>
                </div>
              </Link>
            </article>
          </div>

          <div className="issue-index">
            <div className="issue-index-head">
              <div>
                <h2 id="archive-title" className="display-md">
                  {archiveFilter === "remaining" ? "Ещё в выпуске" : "Оглавление работ"}
                </h2>
                <p className="short-caption">
                  Все 15 проектов портфолио доступны целиком — откройте любой для деталей.
                </p>
              </div>

              <div className="filter-pills" role="group" aria-label="Фильтр проектов">
                {archiveFilters.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={archiveFilter === item.id ? "filter-pill is-active" : "filter-pill"}
                    aria-pressed={archiveFilter === item.id}
                    onClick={() => setArchiveFilter(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <ul className="contents-list">
              {archiveItems.map((project) => (
                <li key={project.slug} className="contents-row">
                  <Link className="contents-link" to={`/projects/${project.slug}`}>
                    <span className="contents-title">{project.name}</span>
                    <span className="contents-caption">{archiveCaption(project)}</span>
                    <span className="contents-meta">
                      <span className="kind-chip kind-chip-quiet">{projectKind(project)}</span>
                      <ArrowRight className="contents-arrow" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="spread spread-cobalt" id="contact" aria-labelledby="contact-title">
        <div className="spread-inner contact-grid">
          <div className="contact-lead">
            <h2 id="contact-title" className="display-xl display-on-dark">
              Есть задача? Напишите мне
            </h2>
            <p className="lead-on-dark">
              Расскажите коротко о проекте в Telegram или по почте — обсудим архитектуру, сроки и запуск.
            </p>
          </div>

          <div className="contact-channels">
            <div className="contact-channel">
              <h3 className="contact-channel-label">Telegram</h3>
              <a
                className="contact-channel-value"
                href={site.telegramHref}
                target="_blank"
                rel="noreferrer"
              >
                {site.telegramLabel}
              </a>
              <div className="contact-channel-actions">
                <a
                  className="pill pill-paper"
                  href={site.telegramHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Написать в Telegram</span>
                  <ArrowRight />
                </a>
              </div>
            </div>

            <div className="contact-channel">
              <h3 className="contact-channel-label">Электронная почта</h3>
              <a className="contact-channel-value" href={site.emailHref}>
                {site.email}
              </a>
              <div className="contact-channel-actions">
                <a className="pill pill-outline-light" href={site.emailHref}>
                  Написать на почту
                </a>
                <button
                  type="button"
                  className={copied ? "pill pill-ghost-light is-copied" : "pill pill-ghost-light"}
                  onClick={handleCopyEmail}
                >
                  <span className="copy-label">
                    {copied ? <CheckIcon /> : <CopyIcon />}
                    <span>{copied ? "Скопировано" : "Скопировать"}</span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
