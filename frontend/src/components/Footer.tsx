import { contacts, nav } from '../data/site'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__bar">
        <a className="brand" href="#about">
          <span className="brand__mark" aria-hidden="true">
            <i />
            <i />
          </span>
          Артём Колпаков
        </a>
        <nav className="footer__nav" aria-label="Разделы">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="footer__contacts">
          <a href={contacts.telegramHref}>{contacts.telegramLabel}</a>
          <a href={contacts.emailHref}>{contacts.emailLabel}</a>
        </div>
      </div>
    </footer>
  )
}
