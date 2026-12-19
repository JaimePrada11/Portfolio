import { useState } from 'react'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'
export default function Header({ en, toggle, archive }) {
  const [open, setOpen] = useState(false)
  return (
    <header
      className="wrap"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <a className="mark" href="./" aria-label="Jaime Prada">
        JP<span>.</span>
      </a>
      <nav
        className={open ? 'open' : ''}
        id="navigation"
        onClick={() => setOpen(false)}
      >
        <a href="./" aria-current={!archive ? 'page' : undefined}>
          {en ? 'Home' : 'Inicio'}
        </a>
        <a href="./#work">{en ? 'Services' : 'Servicios'}</a>
        <a href="./proyectos.html" aria-current={archive ? 'page' : undefined}>
          {en ? 'Projects' : 'Proyectos'}
        </a>
        <a href="./#bio">{en ? 'About' : 'Sobre mí'}</a>
        <a href="./#tecnologias">{en ? 'Technologies' : 'Tecnologías'}</a>
        <a href="#contact">
          {en ? 'Contact' : 'Contacto'} <FiArrowUpRight />
        </a>
      </nav>
      <button
        className="language"
        onClick={toggle}
        aria-label={en ? 'Cambiar a español' : 'Switch to English'}
      >
        <b className={!en ? 'selected' : ''}>ES</b> /{' '}
        <b className={en ? 'selected' : ''}>EN</b>
      </button>
      <button
        className="menu"
        aria-expanded={open}
        aria-controls="navigation"
        aria-label="Menu"
        onClick={() => setOpen(!open)}
      >
        {open ? <FiX /> : <FiMenu />}
      </button>
    </header>
  )
}
