import { useLocation } from "react-router-dom";
import { site } from "../data/site";
import { ArrowUp } from "./Icons";

export function SiteFooter() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <footer className={isHome ? "colophon colophon-on-cobalt" : "colophon"}>
      <div className="colophon-inner">
        <p className="colophon-copy">
          © {site.year} {site.name}
        </p>
        <div className="colophon-links">
          <a href={site.telegramHref} target="_blank" rel="noreferrer">
            {site.telegramLabel}
          </a>
          <a href={site.emailHref}>{site.email}</a>
          <a
            href="#top"
            className="colophon-top"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <span>Наверх</span>
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
