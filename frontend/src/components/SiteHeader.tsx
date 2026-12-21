import { useState } from "react";
import { Link } from "react-router-dom";
import { site } from "../data/site";

const leftLinks = [
  { href: "/#about", label: "Обо мне" },
  { href: "/#services", label: "Услуги" },
];

const rightLinks = [
  { href: "/#works", label: "Работы" },
  { href: "/#contact", label: "Связаться" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="mast">
      <nav className="mast-side mast-left" aria-label="Разделы слева">
        {leftLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <Link className="mast-name" to="/" onClick={() => setOpen(false)}>
        {site.name}
      </Link>
      <nav className="mast-side mast-right" aria-label="Разделы справа">
        {rightLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Закрыть" : "Меню"}
      </button>
      <nav id="site-menu" className={open ? "mast-menu is-open" : "mast-menu"} aria-label="Разделы">
        {[...leftLinks, ...rightLinks].map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
