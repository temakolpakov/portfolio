import { useEffect, useLayoutEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { WorkReel } from "../components/WorkReel";
import { projectKind, projects } from "../data/projects";
import { aboutPoints, services, site, stack } from "../data/site";

const selectionKey = "portfolio-selected";

function readSelection(): string {
  const saved = sessionStorage.getItem(selectionKey);
  if (saved && projects.some((project) => project.slug === saved)) {
    return saved;
  }
  return "casher";
}

export function HomePage() {
  const [selectedSlug, setSelectedSlug] = useState(readSelection);
  const location = useLocation();
  const navigate = useNavigate();
  const selected = projects.find((project) => project.slug === selectedSlug) ?? projects[0];

  useLayoutEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (!id) {
        return;
      }
      document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "auto" });
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, [location.hash, location.pathname]);

  useEffect(() => {
    sessionStorage.setItem(selectionKey, selected.slug);
  }, [selected.slug]);

  const chooseProject = (slug: string) => {
    setSelectedSlug(slug);
  };

  const openProject = (slug: string) => {
    navigate(`/projects/${slug}`);
  };

  return (
    <main className="home-page">
      <section className="stage" id="works" aria-labelledby="stage-title">
        <p className="stage-role">{site.role}</p>
        <div className="stage-work" aria-live="polite">
          <p className="stage-kind">{projectKind(selected)}</p>
          <h1 id="stage-title">{selected.name}</h1>
          <p className="stage-brief">{selected.brief}</p>
          <div className="stage-action">
            <Link className="action" to={`/projects/${selected.slug}`} viewTransition>
              Открыть проект
            </Link>
            <a className="text-link" href={site.telegramHref}>
              Написать в Telegram
            </a>
          </div>
        </div>
        <p className="reel-hint">Листайте ленту работ</p>
        <WorkReel
          items={projects}
          selectedSlug={selected.slug}
          onSelect={chooseProject}
          onOpen={openProject}
          label="Работы"
        />
      </section>

      <section className="band" id="services">
        <h2>Услуги</h2>
        <ul className="service-list">
          {services.map((service) => (
            <li key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <Link to={`/projects/${service.projectSlug}`} viewTransition>
                {service.example}
              </Link>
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

      <section className="band" id="stack">
        <h2>С чем я работаю</h2>
        <ul className="stack-list">
          {stack.map((item) => (
            <li key={item.name}>{item.name}</li>
          ))}
        </ul>
      </section>

      <section className="band contact" id="contact">
        <h2>Связаться</h2>
        <div className="contact-row">
          <a className="action" href={site.telegramHref}>
            {site.telegramLabel}
          </a>
          <a className="action action-quiet" href={site.emailHref}>
            {site.email}
          </a>
        </div>
      </section>
    </main>
  );
}
