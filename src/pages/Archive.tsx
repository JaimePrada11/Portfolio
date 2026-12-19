import './projects.css'
import { Link, useSearchParams } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import { projects } from '../data/Info'
import {
  projectTitle,
  projectId,
  projectNumber,
  projectUrl,
} from '../data/projects'
import { Poster } from '../components/Poster'
const tools = [...new Set(projects.flatMap((p) => p.stack))].sort()
const normalize = (value: string) =>
  value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

export default function Archive({ en }: { en: boolean }) {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const filter = params.get('tech') ?? ''
  function change(key: 'q' | 'tech', value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true, state: { preserveScroll: true } })
  }
  const results = projects.filter(
    (p) =>
      (!filter || p.stack.includes(filter)) &&
      normalize(
        [
          p.title,
          p.titleEn,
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
          onChange={(e) => change('q', e.target.value)}
        />
        <select
          aria-label={en ? 'Technology' : 'Tecnología'}
          value={filter}
          onChange={(e) => change('tech', e.target.value)}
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
        <Link
          className="record"
          key={projectId(p)}
          id={projectId(p)}
          to={projectUrl(p)}
        >
          <Poster project={p} number={projectNumber(p)} />
          <div>
            <h3>{projectTitle(p, en)}</h3>
            <p>{p.description[+en]}</p>
          </div>
          <small>{p.stack.join(' / ')}</small>
          <FiArrowUpRight />
        </Link>
      ))}
    </section>
  )
}
