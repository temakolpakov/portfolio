import { site } from "../data/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p className="site-footer__text">
        © {site.year} {site.name} · {site.role}
      </p>
    </footer>
  );
}
