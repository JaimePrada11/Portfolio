import { Link } from 'react-router-dom'
import type { ProjectData } from '../data/Info'
import { FiArrowUpRight, FiArrowRight, FiArrowLeft } from 'react-icons/fi'
import { projects, github } from '../data/Info'
import { projectTitle, projectNumber, projectUrl } from '../data/projects'
import { Poster } from '../components/Poster'
export default function Project({ p, en }: { p: ProjectData; en: boolean }) {
  const index = projects.indexOf(p)
  const next = projects[(index + 1) % projects.length]
  const prev = projects[(index + projects.length - 1) % projects.length]
  const links: [string, string][] = []
  if ('repo' in p) {
    links.push([
      p.backend ? 'Frontend' : 'GitHub',
      p.repo.startsWith('https') ? p.repo : github + '/' + p.repo,
    ])
    if (p.backend) links.push(['Backend', github + '/' + p.backend])
    if (p.resource) {
      links.push([
        p.resource.label[+en],
        github + '/' + p.repo + '/' + p.resource.path,
      ])
    }
  }
  if (p.demo) links.push([en ? 'Open site' : 'Abrir sitio', p.demo])
  return (
    <article className="case wrap">
      <div className="caseTop caption flex justify-between items-center gap-6 my-[42px] leading-[1.5] tracking-[.04em] max-[701px]:my-7">
        <Link to="/proyectos">
          <FiArrowLeft />
          {en ? 'All projects' : 'Todos los proyectos'}
        </Link>
        <small className="text-active">
          {projectNumber(p)} / {projects.length}
        </small>
      </div>
      <h1 className="text-[min(10vw,165px)] tracking-[-.025em] max-[701px]:text-[13vw]">
        {projectTitle(p, en)}
      </h1>
      <div className="caseBody grid grid-cols-[34%_1fr] grid-rows-[auto_1fr] gap-y-6 gap-x-[8%] mt-12 mb-[72px] max-[701px]:flex max-[701px]:flex-col max-[701px]:gap-[22px] max-[701px]:mt-4 max-[701px]:mb-[42px]">
        <p className="caseIntro text-[clamp(24px,2.4vw,40px)] leading-[1.3] tracking-[-.04em] max-[701px]:text-[clamp(20px,5.6vw,26px)] max-[701px]:leading-[1.4]">
          {p.description[+en]}
        </p>
        <aside className="row-span-2 col-start-1 row-start-1 [&_.poster_small]:text-subtle [&_.poster]:mb-7 max-[701px]:grid max-[701px]:grid-cols-[32%_1fr] max-[701px]:grid-rows-[auto_1fr_auto] max-[701px]:gap-y-1.5 max-[701px]:gap-x-4 max-[701px]:items-start max-[701px]:[&_.poster]:row-span-2 max-[701px]:[&_.poster]:mb-0">
          <Poster project={p} number={projectNumber(p)} />
          <small className="text-subtle">
            {en ? 'Technologies' : 'Tecnologías'}
          </small>
          <p className="mt-2 mb-5 max-[701px]:m-0 max-[701px]:text-[13px]">
            {p.stack.join(' · ')}
          </p>
          <div className="sources font-mono text-[13px] uppercase leading-[1.5] tracking-[.04em] flex gap-[18px] flex-wrap border-t border-line pt-[22px] [&_svg]:text-active max-[701px]:col-span-full max-[701px]:mt-2.5 max-[701px]:py-3.5 max-[701px]:border-b">
            {links.map(([text, url]) => (
              <a key={text} href={url} target="_blank" rel="noreferrer">
                {text} <FiArrowUpRight />
              </a>
            ))}
          </div>
        </aside>
        <div className="copy [&_p]:text-[clamp(16px,1.36vw,22px)] [&_p]:max-w-[60ch] [&_p]:text-muted [&_h2]:text-active [&_h2]:font-mono [&_h2]:font-medium [&_h2]:text-[14px] [&_h2]:leading-[normal] [&_h2]:mt-8 [&_h2]:mb-2.5 [&_h2:first-child]:mt-0">
          {p.overview && <p>{p.overview[+en]}</p>}
          <h2>{en ? 'How it works' : 'Cómo funciona'}</h2>
          <p>{p.workflow[+en]}</p>
          <h2>{en ? 'Implementation' : 'Implementación'}</h2>
          <p>{p.implementation[+en]}</p>
          {p.deployment && (
            <>
              <h2>
                {en
                  ? 'Infrastructure & deployment'
                  : 'Infraestructura y despliegue'}
              </h2>
              <p>{p.deployment[+en]}</p>
            </>
          )}
        </div>
      </div>
      <div className="adjacent font-mono text-[13px] uppercase leading-[1.5] tracking-[.04em] flex justify-between items-center gap-6 border-t border-line pt-[30px] pb-[60px] [&_a:last-child]:text-right [&_svg]:text-active max-[701px]:text-[11px]">
        <Link to={projectUrl(prev)}>
          <FiArrowLeft />
          {projectTitle(prev, en)}
        </Link>
        <Link to={projectUrl(next)}>
          {projectTitle(next, en)}
          <FiArrowRight />
        </Link>
      </div>
    </article>
  )
}
