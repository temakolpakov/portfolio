import { useEffect, useState } from 'react'
import { nav } from '../data/site'

export function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="header">
      <div className="header__bar">
        <a className="brand" href="#about">
          <span className="brand__mark" aria-hidden="true">
            <i />
            <i />
          </span>
          Артём Колпаков
        </a>
        <nav className="nav" aria-label="Разделы">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? 'Закрыть меню' : 'Открыть меню'}</span>
          <span className="menu-btn__icon" aria-hidden="true" />
        </button>
      </div>
      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        {nav.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
      </div>
    </header>
  )
}
