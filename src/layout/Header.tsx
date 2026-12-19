import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FiArrowUpRight, FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi'
import type { usePreferences } from '../hooks/usePreferences'
import './layout.css'

export default function Header({
  en,
  light,
  toggleLanguage,
  toggleTheme,
}: ReturnType<typeof usePreferences>) {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()
  const active =
    hash || (pathname.startsWith('/proyectos') ? '/proyectos' : '/')
  const themeLabel = light
    ? en
      ? 'Use dark theme'
      : 'Activar tema oscuro'
    : en
      ? 'Use light theme'
      : 'Activar tema claro'
  const links = [
    ['/', en ? 'Home' : 'Inicio'],
    ['/#work', en ? 'Services' : 'Servicios'],
    ['/proyectos', en ? 'Projects' : 'Proyectos'],
    ['/#bio', en ? 'About me' : 'Sobre mí'],
    ['#contact', en ? 'Contact' : 'Contacto'],
  ]
  return (
    <header
      className="wrap"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <Link
        to="/"
        className="mark"
        aria-label="Jaime Prada"
        onClick={() => setOpen(false)}
      >
        JP<span>.</span>
      </Link>
      <nav
        className={open ? 'open' : ''}
        id="navigation"
        aria-label={en ? 'Main navigation' : 'Navegación principal'}
        onClick={() => setOpen(false)}
      >
        {links.map(([to, label]) => (
          <Link
            key={to}
            to={to}
            aria-current={
              active === to.replace('/#', '#') ? 'location' : undefined
            }
          >
            {label}
            {to === '#contact' && <FiArrowUpRight />}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-4">
        <button
          className="size-10 justify-center text-xl"
          onClick={toggleTheme}
          aria-label={themeLabel}
          title={themeLabel}
        >
          {light ? <FiMoon /> : <FiSun />}
        </button>
        <button
          className="language min-h-10"
          onClick={toggleLanguage}
          aria-label={en ? 'Cambiar a español' : 'Switch to English'}
        >
          <b className={!en ? 'selected' : ''}>ES</b> /{' '}
          <b className={en ? 'selected' : ''}>EN</b>
        </button>
        <button
          className="menu"
          aria-expanded={open}
          aria-controls="navigation"
          aria-label={en ? 'Menu' : 'Menú'}
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  )
}
