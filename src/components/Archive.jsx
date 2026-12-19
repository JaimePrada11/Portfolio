import { useState } from 'react'
import { FiArrowUpRight, FiArrowRight, FiArrowLeft } from 'react-icons/fi'
import { projects, github } from '../local/Info'
import cat from '../assets/gato2.jpg'
import flower from '../assets/flor.jpg'
import chest from '../assets/torax.jpg'
import parking from '../assets/CampusParking.png'
import delicias from '../assets/DeliciasFood.png'
import starwars from '../assets/StarwarsApi.png'

export const artwork = {
  PetPulse: cat,
  'erp-cjk-backend': flower,
  'payment-links': chest,
}
const screenshots = {
  CampusParking: parking,
  DeliciasFood: delicias,
  Proyecto_JavaScript_RinconAlejandroPradaJaime: starwars,
}
const tools = [...new Set(projects.flatMap((p) => p.stack))].sort()
const idOf = (p) => p.repo.split('/').at(-1)
const num = (p) => String(projects.indexOf(p) + 1).padStart(2, '0')
const params = new URLSearchParams(location.search)
const selected = projects.find((p) => idOf(p) === params.get('proyecto'))
export const projectUrl = (p) =>
  './proyectos.html?proyecto=' + encodeURIComponent(idOf(p))
const normalize = (value) =>
  value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

function Project({ p, en }) {
  const index = projects.indexOf(p)
  const next = projects[(index + 1) % projects.length]
  const prev = projects[(index + projects.length - 1) % projects.length]
  const image = artwork[p.repo] || screenshots[idOf(p)]
  const links = [
    [
      p.backend ? 'Frontend' : 'GitHub',
      p.repo.startsWith('https') ? p.repo : github + '/' + p.repo,
    ],
    ['Backend', p.backend && github + '/' + p.backend],
    ['Demo', p.demo],
  ]
  return (
    <article className="case wrap">
      <div className="caseTop">
        <a href="./proyectos.html">
          <FiArrowLeft />
          {en ? 'All projects' : 'Todos los proyectos'}
        </a>
        <small>
          {num(p)} / {projects.length}
        </small>
      </div>
      <h1>{p.title}</h1>
      <div className="caseBody">
        <aside>
          {image && (
            <img
              className={artwork[p.repo] ? 'artprint' : ''}
              src={image}
              alt={artwork[p.repo] ? '' : p.title}
            />
          )}
          <small>{en ? 'Technologies' : 'Tecnologías'}</small>
          <p>{p.stack.join(' · ')}</p>
          <div className="sources">
            {links.map(
              ([text, url]) =>
                url && (
                  <a key={text} href={url} target="_blank" rel="noreferrer">
                    {text} <FiArrowUpRight />
                  </a>
                ),
            )}
          </div>
        </aside>
        <div className="copy">
          <p>{p.description[+en]}</p>
          <h2>{en ? 'How it works' : 'Cómo funciona'}</h2>
          <p>{p.workflow[+en]}</p>
          <h2>{en ? 'Implementation' : 'Implementación'}</h2>
          <p>{p.implementation[+en]}</p>
        </div>
      </div>
      <div className="adjacent">
        <a href={projectUrl(prev)}>
          <FiArrowLeft />
          {prev.title}
        </a>
        <a href={projectUrl(next)}>
          {next.title}
          <FiArrowRight />
        </a>
      </div>
    </article>
  )
}

export default function Archive({ en }) {
  const [filter, setFilter] = useState('')
  const [query, setQuery] = useState('')
  if (selected) return <Project p={selected} en={en} />
  const results = projects.filter(
    (p) =>
      (!filter || p.stack.includes(filter)) &&
      normalize(
        [
          p.title,
          ...p.description,
          ...p.workflow,
          ...p.implementation,
          ...p.stack,
        ].join(' '),
      ).includes(normalize(query.trim())),
  )
  return (
    <section className="archive wrap">
      <h1>
        {en ? 'Projects' : 'Proyectos'}
        <sup aria-live="polite">({results.length})</sup>
      </h1>
      <div className="filters">
        <input
          type="search"
          aria-label={en ? 'Search' : 'Buscar'}
          placeholder={en ? 'Search projects…' : 'Buscar proyectos…'}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          aria-label={en ? 'Technology' : 'Tecnología'}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">
            {en ? 'All technologies' : 'Todas las tecnologías'}
          </option>
          {tools.map((tool) => (
            <option key={tool}>{tool}</option>
          ))}
        </select>
      </div>
      {!results.length && (
        <p>
          {en ? 'No matching projects.' : 'No hay proyectos que coincidan.'}
        </p>
      )}
      {results.map((p) => (
        <a className="record" key={p.repo} id={idOf(p)} href={projectUrl(p)}>
          <small>{num(p)}</small>
          <div>
            <h3>{p.title}</h3>
            <p>{p.description[+en]}</p>
          </div>
          <small>{p.stack.join(' / ')}</small>
          <FiArrowUpRight />
        </a>
      ))}
    </section>
  )
}
