import { useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import { projects, github } from '../local/Info'

const tools = [...new Set(projects.flatMap((p) => p.stack))].sort()
const idOf = (p) => p.repo.split('/').at(-1)

export default function Archive({ en }) {
  const [filter, setFilter] = useState('')
  const [query, setQuery] = useState('')
  const results = projects.filter(
    (p) =>
      (!filter || p.stack.includes(filter)) &&
      [p.title, p.description[+en], ...p.stack]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  )
  return (
    <section className="archive wrap">
      <h1>
        {en ? 'Projects' : 'Proyectos'}
        <sup>({projects.length})</sup>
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
        <details
          key={p.repo}
          id={idOf(p)}
          open={location.hash === '#' + idOf(p)}
        >
          <summary>
            <small>{String(projects.indexOf(p) + 1).padStart(2, '0')}</small>
            <h3>{p.title}</h3>
            <small>{p.stack.join(' / ')}</small>
          </summary>
          <div className="entry">
            <p>{p.description[+en]}</p>
            <a
              target="_blank"
              rel="noreferrer"
              href={p.repo.startsWith('https') ? p.repo : github + '/' + p.repo}
            >
              {p.backend ? 'Frontend' : 'GitHub'} <FiArrowUpRight />
            </a>
            {p.backend && (
              <a
                target="_blank"
                rel="noreferrer"
                href={github + '/' + p.backend}
              >
                Backend <FiArrowUpRight />
              </a>
            )}
            {p.demo && (
              <a target="_blank" rel="noreferrer" href={p.demo}>
                Demo <FiArrowUpRight />
              </a>
            )}
          </div>
        </details>
      ))}
    </section>
  )
}
