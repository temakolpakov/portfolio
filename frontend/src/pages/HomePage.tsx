import { useEffect, useLayoutEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Cover } from "../components/Cover";
import { projectKind, projects } from "../data/projects";
import { aboutPoints, services, site, stack } from "../data/site";

function useHashLanding() {
  const { hash, pathname } = useLocation();

  useLayoutEffect(() => {
    const id = decodeURIComponent(hash.replace(/^#/, ""));
    if (!id) {
      return;
    }
    const land = () => {
      document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "auto" });
    };
    land();
    const frame = requestAnimationFrame(land);
    return () => cancelAnimationFrame(frame);
  }, [hash, pathname]);
}

function useReveal(root: HTMLElement | null) {
  useEffect(() => {
    if (!root || !document.documentElement.classList.contains("motion")) {
      return;
    }
    const items = Array.from(root.querySelectorAll<HTMLElement>(".reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    items.forEach((item) => {
      const rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        item.classList.add("is-in");
      } else {
        observer.observe(item);
      }
    });
    return () => observer.disconnect();
  }, [root]);
}

export function HomePage() {
  const [page, setPage] = useState<HTMLElement | null>(null);
  useHashLanding();
  useReveal(page);

  return (
    <main className="home" ref={setPage}>
      <section className="opening" aria-labelledby="hero-title">
        <p className="opening-role">{site.role}</p>
        <h1 id="hero-title" className="opening-name">
          Артём
          <br />
          Колпаков
        </h1>
        <p className="opening-line">{aboutPoints[2]}</p>
        <p className="opening-meta">Опыт — 6 лет, более 50 проектов</p>
        <div className="opening-actions">
          <a className="pill pill-primary" href={site.telegramHref}>
            Написать в Telegram
          </a>
        </div>
      </section>

      <section className="works" id="works" aria-labelledby="works-title">
        <h2 id="works-title">Работы</h2>
        <ol className="work-list">
          {projects.map((project, index) => (
            <li key={project.slug} className="reveal" id={`work-${project.slug}`}>
              <Link className="work" to={`/projects/${project.slug}`}>
                <Cover project={project} eager={index < 3} decorative />
                <span className="work-copy">
                  <span className="work-name">{project.name}</span>
                  <span className="work-kind">{projectKind(project)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="services" id="services" aria-labelledby="services-title">
        <h2 id="services-title">Услуги</h2>
        <ul className="service-list">
          {services.map((service) => (
            <li key={service.title} className="reveal">
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <Link to={`/projects/${service.projectSlug}`}>{service.example}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="about" id="about" aria-labelledby="about-title">
        <h2 id="about-title">Обо мне</h2>
        <ul className="about-points">
          {aboutPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      <section className="stack" id="stack" aria-labelledby="stack-title">
        <h2 id="stack-title">С чем я работаю</h2>
        <ul className="stack-list">
          {stack.map((item) => (
            <li key={item.name}>{item.name}</li>
          ))}
        </ul>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="contact-well">
          <h2 id="contact-title">
            Свяжитесь
            <br />
            со мной
          </h2>
          <a className="pill pill-primary" href={site.telegramHref}>
            Написать в Telegram
          </a>
          <ul className="contact-links">
            <li>
              <a href={site.telegramHref}>{site.telegramLabel}</a>
            </li>
            <li>
              <a href={site.emailHref}>{site.email}</a>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
