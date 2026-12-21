import { Link, useLocation } from "react-router-dom";
import { site } from "../data/site";

export function SiteHeader() {
  const { pathname } = useLocation();
  return (
    <header className="mast">
      <Link to="/" className="monogram" aria-label={`${site.name} — главная`}>
        <span>&lt;</span>АК<span>/&gt;</span>
      </Link>
      <nav aria-label="Разделы">
        {pathname === "/" ? <Link to="/#services">Услуги</Link> : <Link to="/#works">Проекты</Link>}
        <Link className="pill" to="/#contact">
          Связаться
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <rect x="2" y="4.5" width="20" height="15" rx="4" />
            <path d="m3 7 7.3 5.7a2.8 2.8 0 0 0 3.4 0L21 7" />
          </svg>
        </Link>
      </nav>
    </header>
  );
}
