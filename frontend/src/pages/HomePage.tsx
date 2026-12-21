import { Fragment, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { Cover } from "../components/Cover";
import { Orbit } from "../components/Orbit";
import { SiteFooter } from "../components/SiteFooter";
import { SoftLink } from "../components/SoftLink";
import { workFor } from "../data/orbit";
import { aboutPoints, services, site } from "../data/site";

function useHashLanding() {
  const { hash, pathname } = useLocation();

  useLayoutEffect(() => {
    const id = decodeURIComponent(hash.replace(/^#/, ""));
    if (!id) {
      return;
    }
    const land = () => {
      const target = document.getElementById(id);
      if (!target) {
        return;
      }
      if (!target.classList.contains("work")) {
        target.scrollIntoView({ block: "start", behavior: "auto" });
        return;
      }
      if (window.matchMedia("(min-width: 1000px)").matches) {
        /* The whole ring sits at the top of the page. */
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        return;
      }
      target.scrollIntoView({ block: "center", behavior: "auto" });
    };
    land();
    const frame = requestAnimationFrame(land);
    return () => cancelAnimationFrame(frame);
  }, [hash, pathname]);
}

const experience = "Опыт — 6 лет, более 50 проектов";

/* Keeps «telegram-ботов» and «backend-разработкой» from breaking at the hyphen. */
function unbroken(text: string) {
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index ? " " : null}
      {word.includes("-") ? <span className="nowrap">{word}</span> : word}
    </Fragment>
  ));
}

export function HomePage() {
  useHashLanding();

  return (
    <main className="home">
      <section className="opening" aria-labelledby="hero-title">
        <h1 id="hero-title">{site.name}</h1>
        <p className="opening-line">{unbroken(aboutPoints[2])}</p>
        <p className="opening-meta">{experience}</p>
        <a className="pill pill-primary" href={site.telegramHref}>
          Написать в Telegram
        </a>
      </section>

      <section className="stage" id="works" aria-labelledby="works-title">
        <h2 id="works-title" className="visually-hidden">
          Работы
        </h2>
        <Orbit />
      </section>

      <section className="services" id="services" aria-labelledby="services-title">
        <h2 id="services-title">Услуги</h2>
        <ul>
          {services.map((service) => {
            const example = workFor(service.projectSlug);
            return (
              <li key={service.title}>
                <SoftLink className="capsule" to={`/projects/${service.projectSlug}`}>
                  {example ? <Cover work={example} decorative /> : null}
                  <span className="capsule-text">
                    <span className="capsule-title">{service.title}</span>
                    <span className="capsule-note">Пример: {service.example}</span>
                  </span>
                </SoftLink>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="ending" id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Свяжитесь со мной</h2>
        <ul className="reach">
          <li>
            <a className="capsule capsule-plain capsule-primary" href={site.telegramHref}>
              <span className="capsule-text">
                <span className="capsule-note">Telegram</span>
                <span className="capsule-title">{site.telegramLabel}</span>
              </span>
            </a>
          </li>
          <li>
            <a className="capsule capsule-plain" href={site.emailHref}>
              <span className="capsule-text">
                <span className="capsule-note">Почта</span>
                <span className="capsule-title">{site.email}</span>
              </span>
            </a>
          </li>
        </ul>
        <SiteFooter />
      </section>
    </main>
  );
}
