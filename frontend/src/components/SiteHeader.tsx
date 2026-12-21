import { useState } from "react";
import { Link } from "react-router-dom";
import { site } from "../data/site";

const links = [
  { href: "/#works", label: "Работы" },
  { href: "/#services", label: "Услуги" },
  { href: "/#about", label: "Обо мне" },
  { href: "/#contact", label: "Связаться" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="top">
      <Link className="top-name" to="/" onClick={() => setOpen(false)}>
        {site.name}
      </Link>
      <nav className="top-links" aria-label="Разделы">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
        <a className="pill pill-primary" href={site.telegramHref}>
          Telegram
        </a>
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
      <nav id="site-menu" className={open ? "top-menu is-open" : "top-menu"} aria-label="Разделы">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a href={site.telegramHref} onClick={() => setOpen(false)}>
          Написать в Telegram
        </a>
      </nav>
    </header>
  );
}
