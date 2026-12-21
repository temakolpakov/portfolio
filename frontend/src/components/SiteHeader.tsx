import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { site } from "../data/site";

const navItems = [
  { href: "/#works", label: "Работы" },
  { href: "/#services", label: "Услуги" },
  { href: "/#contact", label: "Связаться" },
] as const;

export function SiteHeader() {
  const [openedLocation, setOpenedLocation] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";
  const locationKey = `${location.pathname}${location.hash}`;
  const menuOpen = openedLocation === locationKey;
  const showBrand = !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 140);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setOpenedLocation(null);
  const toggleMenu = () => setOpenedLocation((prev) => (prev === locationKey ? null : locationKey));

  return (
    <header className={scrolled ? "site-header site-header--scrolled" : "site-header"}>
      <div className="site-header__inner">
        <Link
          className={showBrand ? "site-brand" : "site-brand site-brand--quiet"}
          to="/"
          onClick={closeMenu}
        >
          {site.name}
        </Link>

        <nav className="site-nav" aria-label="Разделы сайта">
          {navItems.map((item) => (
            <a key={item.href} className="site-nav__link" href={item.href}>
              {item.label}
            </a>
          ))}
          <a
            className="site-nav__cta"
            href={site.telegramHref}
            target="_blank"
            rel="noreferrer"
          >
            Telegram
          </a>
        </nav>

        <div className="site-header__mobile-actions">
          <a
            className="site-nav__cta site-nav__cta--compact"
            href={site.telegramHref}
            target="_blank"
            rel="noreferrer"
          >
            Telegram
          </a>
          <button
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={toggleMenu}
          >
            {menuOpen ? "Закрыть" : "Меню"}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav id="mobile-nav" className="mobile-drawer" aria-label="Мобильное меню">
          {navItems.map((item) => (
            <a
              key={item.href}
              className="mobile-drawer__link"
              href={item.href}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <a
            className="mobile-drawer__link mobile-drawer__link--accent"
            href={site.emailHref}
            onClick={closeMenu}
          >
            {site.email}
          </a>
        </nav>
      ) : null}
    </header>
  );
}
