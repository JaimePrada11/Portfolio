import { useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import { projects } from '../local/Info'
import { projectId, projectNumber, projectUrl } from '../local/projects'
import { Poster } from '../components/Poster'
const tools = [...new Set(projects.flatMap((p) => p.stack))].sort()
const normalize = (value) =>
  value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

export default function Archive({ en }) {
  const [filter, setFilter] = useState('')
  const [query, setQuery] = useState('')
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
        <a
          className="record"
          key={p.repo}
          id={projectId(p)}
          href={projectUrl(p)}
        >
          <Poster project={p} number={projectNumber(p)} />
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
