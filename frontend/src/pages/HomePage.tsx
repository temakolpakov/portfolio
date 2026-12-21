import { useLayoutEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { projectKind, projects, type Project } from "../data/projects";
import { aboutLong, aboutPoints, services, site, stack } from "../data/site";

const selectionKey = "portfolio-selected";
const filterKey = "portfolio-filter";

const kinds = ["Бот", "Бекенд", "Админ-панель", "Система"] as const;
const kindTitles: Record<(typeof kinds)[number], string> = {
  Бот: "Боты",
  Бекенд: "Бекенд",
  "Админ-панель": "Админ-панели",
  Система: "Системы",
};

function readSelection(): string {
  const saved = sessionStorage.getItem(selectionKey);
  if (saved && projects.some((project) => project.slug === saved)) {
    return saved;
  }
  return "volleyball";
}

function readFilter(): string {
  const saved = sessionStorage.getItem(filterKey);
  if (saved === "all" || kinds.includes(saved as (typeof kinds)[number])) {
    return saved ?? "all";
  }
  return "all";
}

function grouped(list: Project[]) {
  return kinds
    .map((kind) => ({
      kind,
      title: kindTitles[kind],
      items: list.filter((project) => projectKind(project) === kind),
    }))
    .filter((group) => group.items.length > 0);
}

export function HomePage() {
  const [selectedSlug, setSelectedSlug] = useState(readSelection);
  const [filter, setFilter] = useState(readFilter);
  const location = useLocation();

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((project) => projectKind(project) === filter)),
    [filter],
  );
  const selected = visible.find((project) => project.slug === selectedSlug) ?? visible[0] ?? projects[1];
  const groups = grouped(visible);

  useLayoutEffect(() => {
    let settleUntil = 0;

    const scrollToHash = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (!id) {
        return;
      }
      document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "auto" });
    };

    const settle = () => {
      settleUntil = Date.now() + 2000;
      scrollToHash();
    };

    const onAssetReady = () => {
      if (Date.now() <= settleUntil) {
        scrollToHash();
      }
    };

    settle();
    window.addEventListener("hashchange", settle);

    const pending = Array.from(document.images).filter((image) => !image.complete);
    pending.forEach((image) => {
      image.addEventListener("load", onAssetReady);
      image.addEventListener("error", onAssetReady);
    });

    return () => {
      window.removeEventListener("hashchange", settle);
      pending.forEach((image) => {
        image.removeEventListener("load", onAssetReady);
        image.removeEventListener("error", onAssetReady);
      });
    };
  }, [location.hash, location.pathname]);

  const chooseProject = (slug: string) => {
    setSelectedSlug(slug);
    sessionStorage.setItem(selectionKey, slug);
    document.getElementById("open-issue")?.scrollIntoView({ block: "nearest", behavior: "auto" });
  };

  const chooseFilter = (next: string) => {
    setFilter(next);
    sessionStorage.setItem(filterKey, next);
    const nextVisible = next === "all" ? projects : projects.filter((project) => projectKind(project) === next);
    if (!nextVisible.some((project) => project.slug === selectedSlug) && nextVisible[0]) {
      chooseProject(nextVisible[0].slug);
    }
  };

  const moveSelection = (direction: 1 | -1) => {
    const focusedId = document.activeElement instanceof HTMLElement ? document.activeElement.id : "";
    const focusedSlug = focusedId.startsWith("work-") ? focusedId.slice("work-".length) : selected.slug;
    const index = visible.findIndex((project) => project.slug === focusedSlug);
    const next = visible[(index + direction + visible.length) % visible.length];
    chooseProject(next.slug);
    document.getElementById(`work-${next.slug}`)?.focus({ preventScroll: true });
  };

  return (
    <main className="home-page">
      <section className="intro" aria-labelledby="hero-title">
        <h1 id="hero-title">{site.role}</h1>
        <p>{aboutPoints[2]}</p>
      </section>

      <section className="catalog" id="works" aria-labelledby="works-title">
        <div className="catalog-bar">
          <h2 id="works-title">Работы</h2>
          <div className="filters" role="group" aria-label="Вид работы">
            <button type="button" aria-pressed={filter === "all"} onClick={() => chooseFilter("all")}>
              Все
            </button>
            {kinds.map((kind) => (
              <button key={kind} type="button" aria-pressed={filter === kind} onClick={() => chooseFilter(kind)}>
                {kindTitles[kind]}
              </button>
            ))}
          </div>
        </div>

        <article className="issue" id="open-issue" aria-live="polite">
          <p className="issue-kind">{projectKind(selected)}</p>
          <h3>{selected.name}</h3>
          <p className="issue-brief">{selected.brief}</p>
          <p>{selected.summary}</p>
          <div className="issue-actions">
            <Link className="button" to={`/projects/${selected.slug}`}>
              Открыть проект
            </Link>
            <a className="text-link" href={site.telegramHref}>
              Написать в Telegram
            </a>
          </div>
        </article>

        <div
          className="slips"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight" || event.key === "ArrowDown") {
              event.preventDefault();
              moveSelection(1);
            }
            if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
              event.preventDefault();
              moveSelection(-1);
            }
          }}
        >
          {groups.map((group) => (
            <section className="slip-group" key={group.kind} aria-label={group.title}>
              {filter === "all" ? <h3>{group.title}</h3> : null}
              <ul>
                {group.items.map((project) => (
                  <li key={project.slug}>
                    <button
                      id={`work-${project.slug}`}
                      type="button"
                      className={project.slug === selected.slug ? "is-current" : undefined}
                      aria-pressed={project.slug === selected.slug}
                      onClick={() => chooseProject(project.slug)}
                    >
                      <span className="slip-name">{project.name}</span>
                      <span className="slip-brief">{project.brief}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      <section className="band" id="services">
        <h2>Услуги</h2>
        <ul className="service-list">
          {services.map((service) => (
            <li key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <Link to={`/projects/${service.projectSlug}`}>{service.example}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="band" id="about">
        <h2>Обо мне</h2>
        <ul className="about-points">
          {aboutPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      <section className="band" id="approach">
        <h2>Как я работаю</h2>
        <div className="prose">
          {aboutLong.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="band" id="stack">
        <h2>С чем я работаю</h2>
        <ul className="stack-list">
          {stack.map((item) => (
            <li key={item.name}>
              <strong>{item.name}</strong>
              <span>{item.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="band demonstration" id="demonstration">
        <h2>{projects[1].name}</h2>
        <p>{projects[1].summary}</p>
        <div className="shots">
          {projects[1].gallery
            .filter((image) => image.src.endsWith(".PNG"))
            .map((image) => (
              <img key={image.src} src={image.src} alt={image.alt} />
            ))}
        </div>
        <Link className="text-link" to="/projects/volleyball">
          Открыть проект
        </Link>
      </section>

      <section className="band contact" id="contact">
        <h2>Связаться</h2>
        <div className="contact-row">
          <div>
            <h3>Telegram</h3>
            <p>{site.telegramLabel}</p>
            <a className="button" href={site.telegramHref}>
              Написать в Telegram
            </a>
          </div>
          <div>
            <h3>Email</h3>
            <p>{site.email}</p>
            <a className="button" href={site.emailHref}>
              Написать на почту
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
