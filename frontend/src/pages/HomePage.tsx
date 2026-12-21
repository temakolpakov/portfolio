import { Link } from "react-router-dom";
import { Cover } from "../components/Cover";
import { TelegramLink } from "../components/TelegramLink";
import { getProject, projects } from "../data/projects";
import { services, site } from "../data/site";

export function HomePage() {
  return (
    <main>
      <section id="works" className="sky" aria-labelledby="name">
        <div className="intro">
          <img className="flight" src="/flight.svg" alt="" />
          <h1 id="name">{site.name}</h1>
          <p>Пишу бэкенд на Python, делаю<br /> Telegram-ботов и админ-панели.</p>
          <TelegramLink />
        </div>
        <ul className="works" aria-label="Проекты">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link id={`work-${project.slug}`} to={`/projects/${project.slug}`} className="work">
                <Cover project={project} decorative />
                <span>{project.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="services" className="services" aria-labelledby="services-title">
        <h2 id="services-title">Услуги</h2>
        <p>6 лет разработки на Python, более 50 проектов</p>
        <ul>
          {services.map((service) => {
            const project = getProject(service.projectSlug);
            return project && (
              <li key={service.projectSlug}>
                <Link id={`service-${project.slug}`} to={`/projects/${project.slug}`}>
                  <Cover project={project} decorative />
                  <span>{service.title}<small>{project.name}</small></span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <img className="flight" src="/flight.svg" alt="" />
        <h2 id="contact-title">Обсудим проект?</h2>
        <TelegramLink label={site.telegramLabel} />
        <a className="email" href={site.emailHref}>{site.email}</a>
      </section>
    </main>
  );
}
