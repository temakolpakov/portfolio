import { Link, useLocation } from "react-router-dom";
import { site } from "../data/site";

export function SiteHeader() {
  const { pathname } = useLocation();
  const atHome = pathname === "/";

  return (
    <header className="top">
      {atHome ? (
        <span />
      ) : (
        <Link className="top-name" to="/">
          {site.name}
        </Link>
      )}
      <Link className="pill pill-quiet" to="/#contact">
        Связаться
      </Link>
    </header>
  );
}
