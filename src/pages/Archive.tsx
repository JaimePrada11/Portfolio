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
    <section className="archive wrap py-[6vw] max-[701px]:py-11">
      <h1 className="text-[min(14vw,220px)] tracking-[-.03em]">
        {en ? 'Projects' : 'Proyectos'}
        <sup className="text-active align-top text-[3vw]" aria-live="polite">
          ({results.length})
        </sup>
      </h1>
      <div className="filters flex items-center justify-between gap-[15px] my-[4vw] max-[701px]:flex-col max-[701px]:gap-2 max-[701px]:my-6 [&>*]:min-w-0 [&>*]:bg-transparent [&>*]:border-b [&>*]:text-inherit [&>*]:font-mono [&>*]:text-[14px] [&>*]:py-3.5 [&>*]:px-0 [&>*]:rounded-none max-[701px]:[&>*]:w-full [&_option]:bg-surface">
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
          className="record group grid grid-cols-[10%_1fr_25%_34px] gap-[2vw] border-t border-line py-8 scroll-mt-7 [&_.poster_small]:hidden max-[901px]:grid-cols-[18%_1fr_30px] max-[901px]:gap-4 max-[901px]:[&_.poster]:row-span-2 max-[701px]:grid-cols-[21%_1fr_20px] max-[701px]:gap-2.5 max-[701px]:items-start max-[701px]:py-[22px]"
          key={projectId(p)}
          id={projectId(p)}
          to={projectUrl(p)}
        >
          <Poster project={p} number={projectNumber(p)} />
          <div>
            <h3>{projectTitle(p, en)}</h3>
            <p className="text-muted max-w-[55ch] mt-3 max-[701px]:text-[14px]">
              {p.description[+en]}
            </p>
          </div>
          <small className="max-[901px]:row-start-2 max-[901px]:col-start-2 max-[901px]:text-subtle max-[901px]:text-[11px]">
            {p.stack.join(' / ')}
          </small>
          <FiArrowUpRight className="text-active text-[32px] transition-transform group-hover:translate-x-[3px] group-hover:-translate-y-[3px] max-[901px]:row-start-1 max-[901px]:col-start-3 max-[701px]:text-[24px]" />
        </Link>
      ))}
    </section>
  )
}
