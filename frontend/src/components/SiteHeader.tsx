import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { site } from "../data/site";

const navLinks = [
  { href: "/#stories", label: "Истории" },
  { href: "/#services", label: "Услуги" },
  { href: "/#about", label: "О себе" },
  { href: "/#contact", label: "Контакты" },
];

export function SiteHeader() {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const location = useLocation();
  const routeKey = `${location.pathname}${location.hash}`;
  const open = openKey === routeKey;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenKey(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const closeMenu = () => setOpenKey(null);
  const toggleMenu = () => setOpenKey((current) => (current === routeKey ? null : routeKey));

  return (
    <header className="masthead">
      <div className="masthead-inner">
        <Link className="masthead-brand" to="/" onClick={closeMenu}>
          {site.name}
        </Link>

        <nav className="masthead-nav" aria-label="Разделы">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="masthead-link">
              {link.label}
            </a>
          ))}
          <a
            className="pill pill-ink pill-sm"
            href={site.telegramHref}
            target="_blank"
            rel="noreferrer"
          >
            Telegram
          </a>
        </nav>

        <button
          className="masthead-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={toggleMenu}
        >
          {open ? "Закрыть" : "Меню"}
        </button>
      </div>

      <nav
        id="mobile-nav"
        className={open ? "mobile-drawer is-open" : "mobile-drawer"}
        aria-label="Мобильная навигация"
        aria-hidden={!open}
      >
        <div className="mobile-drawer-inner">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-drawer-link"
              tabIndex={open ? 0 : -1}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
          <a
            className="pill pill-cobalt"
            href={site.telegramHref}
            target="_blank"
            rel="noreferrer"
            tabIndex={open ? 0 : -1}
            onClick={closeMenu}
          >
            Написать в Telegram
          </a>
        </div>
      </nav>
    </header>
  );
}
