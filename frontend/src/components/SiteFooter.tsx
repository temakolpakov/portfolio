import { site, stack } from "../data/site";

export function SiteFooter() {
  return (
    <footer className="foot">
      <p className="foot-stack">{stack.map((item) => item.name).join(", ")}</p>
      <p>
        © {site.year} {site.name}
      </p>
    </footer>
  );
}
