import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { site } from "../data/site";

const links = [
  { href: "/#about", label: "Обо мне" },
  { href: "/#services", label: "Услуги" },
  { href: "/#projects", label: "Проекты" },
  { href: "/#contact", label: "Контакты" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="site-header">
      <Link className="brand" to="/" onClick={() => setOpen(false)}>
        {site.name}
      </Link>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Закрыть" : "Меню"}
      </button>
      <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"} aria-label="Разделы">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => {
              setOpen(false);
              if (location.pathname !== "/") {
                return;
              }
            }}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
