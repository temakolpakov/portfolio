import { site } from "../data/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>
        © {site.year} {site.name}
      </p>
    </footer>
  );
}
