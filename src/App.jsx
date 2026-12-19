import { useEffect, useState } from 'react'
import {
  FiArrowDown,
  FiArrowRight,
  FiArrowLeft,
  FiArrowUpRight,
  FiArrowUp,
  FiMenu,
  FiX,
} from 'react-icons/fi'
import { projects, certificates, email, linkedin, github } from './local/Info'
import skull from './assets/cabeza.jpg'
import heart from './assets/corazon.jpg'
import flower from './assets/flor.jpg'
import portrait from './assets/me.jpg'
import Archive, { artwork, projectUrl } from './components/Archive'
import './App.css'

const archive = location.pathname.endsWith('/proyectos.html')
const plates = [
  [skull, 'Memoria', 'Memory'],
  [heart, 'Pulso', 'Pulse'],
  [flower, 'Origen', 'Origin'],
]
const featured = projects.filter((p) => artwork[p.repo])
const number = (n) => String(n).padStart(2, '0')

function Header({ en, toggle }) {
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
        <a href="./proyectos.html" aria-current={archive ? 'page' : undefined}>
          {en ? 'Projects' : 'Proyectos'}
        </a>
        <a href="./#bio">{en ? 'About' : 'Sobre mí'}</a>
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

function Plate({ en }) {
  const [index, setIndex] = useState(0)
  const [src, esLabel, enLabel] = plates[index]
  return (
    <figure>
      <div className={'plate plate-' + index}>
        <div className="sun" />
        <img key={src} src={src} alt={en ? enLabel : esLabel} />
        <i>+</i>
        <i>+</i>
        <i>+</i>
        <i>+</i>
        <div className="scale" />
        <div className="serial">JP — RX / {number(index + 1)}</div>
      </div>
      <figcaption>
        <span aria-live="polite">
          Fig. {number(index + 1)} &nbsp; — &nbsp; {en ? enLabel : esLabel}
        </span>
        <button
          aria-label={en ? 'Previous image' : 'Imagen anterior'}
          onClick={() => setIndex((index + plates.length - 1) % plates.length)}
        >
          <FiArrowLeft />
        </button>
        <button
          aria-label={en ? 'Next image' : 'Siguiente imagen'}
          onClick={() => setIndex((index + 1) % plates.length)}
        >
          <FiArrowRight />
        </button>
      </figcaption>
    </figure>
  )
}

function Home({ en }) {
  return (
    <>
      <section className="cover wrap">
        <div className="title">
          <div className="edition">
            {en ? 'Portfolio' : 'Portafolio'} <em /> {new Date().getFullYear()}
          </div>
          <h1>
            Jaime
            <span className="asterisk" aria-hidden="true" /> <br />
            Prada
          </h1>
          <p>{en ? 'Full Stack Developer' : 'Desarrollador Full Stack'}</p>
          <a className="focus" href="./#skills">
            {en ? 'Automation & AI agents' : 'Automatización y agentes de IA'}{' '}
            <FiArrowDown />
          </a>
        </div>
        <Plate en={en} />
        <a className="down" href="#work">
          <FiArrowDown />
          {en ? 'Selected work' : 'Ver proyectos'}
        </a>
      </section>
      <section id="work" className="paper">
        <div className="wrap">
          <div className="eyebrow">
            01 / {en ? 'Selected work' : 'Selección de proyectos'}
          </div>
          <div className="works">
            {featured.map((project) => {
              const img = artwork[project.repo]
              return (
                <a href={projectUrl(project)} key={project.repo}>
                  <div className="print">
                    <img loading="lazy" src={img} alt="" />
                  </div>
                  <h3>
                    {project.title}
                    <FiArrowUpRight />
                  </h3>
                  <p>{project.description[+en]}</p>
                  <small>{project.stack.join(' / ')}</small>
                  <span className="read">
                    {en ? 'View project' : 'Ver proyecto'} <FiArrowRight />
                  </span>
                </a>
              )
            })}
          </div>
          <a className="all" href="./proyectos.html">
            {en ? 'All projects' : 'Todos los proyectos'}{' '}
            <sup>({projects.length})</sup> <FiArrowRight />
          </a>
        </div>
      </section>
      <section className="wrap bio" id="bio">
        <div className="eyebrow">02 / {en ? 'About me' : 'Sobre mí'}</div>
        <div className="story">
          <img loading="lazy" alt="Jaime Prada" src={portrait} />
          <div>
            <h2>
              {en
                ? 'From biomedical equipment to software.'
                : 'De la biomedicina al software.'}
            </h2>
            <p>
              {en
                ? 'I trained in biomedical equipment maintenance. Today I develop web applications, connect systems with n8n and automate repetitive tasks with Rocketbot. I also build AI agents with LangGraph.'
                : 'Me formé en mantenimiento de equipos biomédicos. Hoy desarrollo aplicaciones web, conecto sistemas con n8n y automatizo tareas repetitivas con Rocketbot. También construyo agentes de IA con LangGraph.'}
            </p>
            <div className="certs">
              {certificates.map(([company, title, year, id]) => (
                <a
                  key={id}
                  href={'https://drive.google.com/file/d/' + id + '/view'}
                  target="_blank"
                  rel="noreferrer"
                >
                  <small>
                    {company} / {year}
                  </small>
                  {title}
                  <FiArrowUpRight />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="eyebrow" id="skills">
          03 / {en ? 'Services & tools' : 'Servicios y tecnologías'}
        </div>
        {[
          [
            en ? 'Automation & RPA' : 'Automatización y RPA',
            'n8n, Rocketbot, Zoho CRM',
          ],
          [
            en ? 'Artificial intelligence' : 'Inteligencia artificial',
            en ? 'AI agents with LangGraph' : 'Agentes de IA con LangGraph',
          ],
          [
            en ? 'Web interfaces' : 'Interfaces web',
            'React, JavaScript, HTML, CSS, Tailwind',
          ],
          ['Backend & APIs', 'Java, Spring Boot, Python, FastAPI, Node.js'],
          [
            en ? 'Data modeling' : 'Modelado de datos',
            'PostgreSQL, MySQL, SQLAlchemy',
          ],
        ].map(([title, tools]) => (
          <div key={title} className="service">
            <h3>{title}</h3>
            <p>{tools}</p>
          </div>
        ))}
      </section>
    </>
  )
}

export default function App() {
  const [en, setEn] = useState(() => localStorage.getItem('lang') === 'en')
  useEffect(() => {
    document.documentElement.lang = en ? 'en' : 'es'
    localStorage.setItem('lang', document.documentElement.lang)
    document.title = archive
      ? (document.querySelector('.case h1')?.textContent ||
          (en ? 'Project archive' : 'Archivo de proyectos')) + ' — Jaime Prada'
      : en
        ? 'Jaime Prada — Full Stack, Automation & AI'
        : 'Jaime Prada — Full Stack, automatización e IA'
  }, [en])
  useEffect(() => {
    if (location.hash)
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: 'instant' })
  }, [])
  return (
    <>
      <Header en={en} toggle={() => setEn(!en)} />
      <main>{archive ? <Archive en={en} /> : <Home en={en} />}</main>
      <footer id="contact">
        <div className="wrap">
          <div className="eyebrow">{en ? 'Contact' : 'Contacto'}</div>
          <a href={'mailto:' + email} className="mail">
            {en ? 'Let’s talk' : 'Hablemos'} <FiArrowUpRight />
          </a>
          <div className="social">
            <a href={'mailto:' + email}>{email}</a>
            <a href={github}>GitHub ↗</a>
            <a href={linkedin}>LinkedIn ↗</a>
            <a href="#" aria-label={en ? 'Top' : 'Subir'}>
              <FiArrowUp />
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
