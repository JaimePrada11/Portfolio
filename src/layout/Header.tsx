import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FiArrowUpRight, FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi'
import type { usePreferences } from '../hooks/usePreferences'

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
      className="wrap flex items-center h-[84px] justify-between border-b border-line relative z-4 max-[901px]:h-16"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <Link
        to="/"
        className="mark font-display font-normal text-[40px] leading-none tracking-[-.055em] gap-0.5 max-[901px]:text-[32px]"
        aria-label="Jaime Prada"
        onClick={() => setOpen(false)}
      >
        JP<span className="text-active">.</span>
      </Link>
      <nav
        className={`items-center gap-[3vw] max-[1061px]:gap-[18px] min-[901px]:flex max-[901px]:absolute max-[901px]:flex-col max-[901px]:items-start max-[901px]:top-full max-[901px]:-inset-x-[5.55%] max-[901px]:bg-surface max-[901px]:py-[30px] max-[901px]:px-[6%] max-[901px]:border-b max-[901px]:border-line max-[901px]:text-[16px] ${open ? 'flex' : 'hidden'}`}
        id="navigation"
        aria-label={en ? 'Main navigation' : 'Navegación principal'}
        onClick={() => setOpen(false)}
      >
        {links.map(([to, label]) => (
          <Link
            className="aria-[current=location]:before:size-[7px] aria-[current=location]:before:bg-accent"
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
          className="language min-h-10 text-subtle [&_b]:font-medium"
          onClick={toggleLanguage}
          aria-label={en ? 'Cambiar a español' : 'Switch to English'}
        >
          <b className={!en ? 'text-active' : ''}>ES</b> /{' '}
          <b className={en ? 'text-active' : ''}>EN</b>
        </button>
        <button
          className="menu hidden max-[901px]:flex text-[24px]"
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
