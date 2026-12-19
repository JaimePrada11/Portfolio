import { useEffect, useState } from 'react'
import {
  FiArrowDown,
  FiArrowUpRight,
  FiArrowUp,
  FiMail,
  FiMenu,
  FiX,
  FiChevronDown,
  FiGlobe,
  FiLayers,
  FiDatabase,
  FiCode,
  FiTruck,
  FiCalendar,
  FiKey,
  FiMap,
  FiBook,
  FiFlag,
  FiStar,
  FiCoffee,
} from 'react-icons/fi'
import { FaGithub, FaLinkedin, FaJava } from 'react-icons/fa'
import {
  SiReact,
  SiSpringboot,
  SiPython,
  SiMysql,
  SiJavascript,
  SiNodedotjs,
  SiGit,
} from 'react-icons/si'
import { projects, certificates, github, linkedin, email } from './local/Info'
import Knot from './components/Knot'
import './App.css'

const sections = ['inicio', 'projects', 'Aboutme', 'services', 'contact']
const technologies = [
  [SiReact, 'React'],
  [SiJavascript, 'JavaScript'],
  [FaJava, 'Java'],
  [SiSpringboot, 'Spring Boot'],
  [SiPython, 'Python'],
  [SiNodedotjs, 'Node.js'],
  [SiMysql, 'MySQL'],
  [SiGit, 'Git'],
]
const socials = [
  [FaGithub, 'GitHub', github],
  [FaLinkedin, 'LinkedIn', linkedin],
  [FiMail, 'Email', 'mailto:' + email],
]
const icons = [
  FiCalendar,
  FiTruck,
  FiKey,
  FiMap,
  FiDatabase,
  FiBook,
  FiFlag,
  FiStar,
  FiCoffee,
]
const services = [
  [
    FiLayers,
    'Interfaces web',
    'Web interfaces',
    'Desarrollo interfaces con React que se adaptan a móviles y escritorio.',
    'I build responsive React interfaces for mobile and desktop.',
  ],
  [
    FiCode,
    'Backend y APIs',
    'Backend & APIs',
    'Desarrollo aplicaciones Java y APIs REST con Spring Boot, FastAPI y Node.js.',
    'I build Java applications and REST APIs using Spring Boot, FastAPI and Node.js.',
  ],
  [
    FiDatabase,
    'Bases de datos',
    'Databases',
    'Diseño modelos relacionales y consultas con MySQL y PostgreSQL.',
    'I design relational models and queries using MySQL and PostgreSQL.',
  ],
]

function Header({ en, toggle }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('inicio')
  const labels = en
    ? ['Home', 'Projects', 'About me', 'Services', 'Let’s talk']
    : ['Inicio', 'Proyectos', 'Sobre mí', 'Servicios', 'Hablemos']
  useEffect(() => {
    function track() {
      const current = sections.filter(
        (id) => document.getElementById(id).getBoundingClientRect().top <= 130,
      )
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      setActive(atEnd ? 'services' : current.at(-1) || 'inicio')
    }
    track()
    window.addEventListener('scroll', track)
    return () => window.removeEventListener('scroll', track)
  }, [])
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <div className="wrap top">
        <a
          href="#inicio"
          className="logo"
          aria-label="Jaime Prada"
          onClick={() => setOpen(false)}
        >
          <span>&lt;</span>JP<span>/&gt;</span>
        </a>
        <nav id="nav" className={open ? 'open' : ''}>
          {sections.slice(0, 4).map((id, i) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {labels[i]}
            </a>
          ))}
        </nav>
        <button
          className="language"
          onClick={toggle}
          aria-label={en ? 'Cambiar a español' : 'Switch to English'}
        >
          <FiGlobe />
          {en ? 'ES' : 'EN'}
        </button>
        <a className="talk" href="#contact" onClick={() => setOpen(false)}>
          {labels[4]} <FiArrowUpRight />
        </a>
        <button
          className="menu"
          aria-label={en ? 'Menu' : 'Menú'}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  )
}

function Socials() {
  return (
    <div className="socials">
      {socials.map(([Icon, label, url]) => (
        <a
          key={label}
          href={url}
          aria-label={label}
          title={label}
          target="_blank"
          rel="noreferrer"
        >
          <Icon />
        </a>
      ))}
    </div>
  )
}

function Projects({ en }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <section id="projects" className="block">
      <div className="heading">
        <h2>
          {en ? 'Selected projects' : 'Proyectos destacados'}
          <span>.</span>
        </h2>
        <button aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded
            ? en
              ? 'Show less'
              : 'Ver menos'
            : en
              ? 'All projects'
              : 'Ver todos'}{' '}
          <FiChevronDown />
        </button>
      </div>
      <div className="cards">
        {projects
          .slice(0, expanded ? projects.length : 3)
          .map(({ title, repo, stack, description, demo }, i) => {
            const Icon = icons[i]
            return (
              <article key={repo}>
                <Icon className="symbol" />
                <h3>{title}</h3>
                <p>{description[Number(en)]}</p>
                <div className="tags">
                  {stack.map((t) => (
                    <small key={t}>{t}</small>
                  ))}
                </div>
                <div className="links">
                  <a
                    href={repo.startsWith('https') ? repo : github + '/' + repo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaGithub /> {en ? 'Code' : 'Código'}
                  </a>
                  {demo && (
                    <a href={demo} target="_blank" rel="noreferrer">
                      Demo <FiArrowUpRight />
                    </a>
                  )}
                </div>
              </article>
            )
          })}
      </div>
    </section>
  )
}

export default function App() {
  const [en, setEn] = useState(() => localStorage.getItem('lang') === 'en')
  useEffect(() => {
    document.documentElement.lang = en ? 'en' : 'es'
    localStorage.setItem('lang', document.documentElement.lang)
  }, [en])
  return (
    <>
      <Header en={en} toggle={() => setEn(!en)} />
      <main className="wrap">
        <section id="inicio" className="hero">
          <div className="intro">
            <div className="hello">{en ? 'Hi, I’m' : 'Hola, soy'}</div>
            <h1>
              Jaime Prada<span>.</span>
            </h1>
            <h2>{en ? 'Full Stack Developer' : 'Desarrollador Full Stack'}</h2>
            <p>
              {en
                ? 'I build web applications from the database to the interface, and automate processes with AI agents.'
                : 'Creo aplicaciones web desde la base de datos hasta la interfaz y automatizo procesos con agentes de IA.'}
            </p>
            <div className="actions">
              <a className="primary" href="#projects">
                {en ? 'View projects' : 'Ver proyectos'} <FiArrowDown />
              </a>
              <Socials />
            </div>
          </div>
          <Knot />
        </section>
        <ul className="tech">
          {technologies.map(([Icon, name]) => (
            <li key={name}>
              <Icon />
              {name}
            </li>
          ))}
        </ul>
        <Projects en={en} />
        <section id="Aboutme" className="block bio">
          <div>
            <h2>
              {en ? 'About me' : 'Sobre mí'}
              <span>.</span>
            </h2>
            <p>
              {en
                ? 'My background is in biomedical equipment maintenance. Today I build software to manage everything from veterinary appointments to building access. I also work with LangGraph and Zoho CRM to automate everyday tasks.'
                : 'Me formé en mantenimiento de equipos biomédicos. Hoy desarrollo software para gestionar desde citas veterinarias hasta el acceso a edificios. También trabajo con LangGraph y Zoho CRM para automatizar tareas cotidianas.'}
            </p>
          </div>
          <div>
            <h3>{en ? 'Certificates' : 'Certificaciones'}</h3>
            {certificates.map(([company, title, year, id]) => (
              <a
                className="certificate"
                key={id}
                href={'https://drive.google.com/file/d/' + id + '/view'}
                target="_blank"
                rel="noreferrer"
              >
                <div>
                  <small>
                    {company} · {year}
                  </small>
                  {title}
                </div>
                <FiArrowUpRight />
              </a>
            ))}
          </div>
        </section>
        <section className="block" id="services">
          <h2>
            {en ? 'Services' : 'Servicios'}
            <span>.</span>
          </h2>
          <div className="cards">
            {services.map(([Icon, esTitle, enTitle, esText, enText]) => (
              <article key={esTitle}>
                <Icon className="symbol" />
                <h3>{en ? enTitle : esTitle}</h3>
                <p>{en ? enText : esText}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="wrap block">
          <h2>
            {en ? 'Let’s talk' : 'Hablemos'}
            <span>.</span>
          </h2>
          <a className="email" href={'mailto:' + email}>
            {email} <FiArrowUpRight />
          </a>
          <div className="bottom">
            <Socials />
            <small>© {new Date().getFullYear()} Jaime Prada</small>
            <a href="#inicio" aria-label={en ? 'Back to top' : 'Volver arriba'}>
              <FiArrowUp />
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
