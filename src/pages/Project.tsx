import './projects.css'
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
      links.push([p.resource.label[+en], github + '/' + p.repo + '/' + p.resource.path])
    }
  }
  if (p.demo) links.push([en ? 'Open site' : 'Abrir sitio', p.demo])
  return (
    <article className="case wrap">
      <div className="caseTop">
        <Link to="/proyectos">
          <FiArrowLeft />
          {en ? 'All projects' : 'Todos los proyectos'}
        </Link>
        <small>
          {projectNumber(p)} / {projects.length}
        </small>
      </div>
      <h1>{projectTitle(p, en)}</h1>
      <div className="caseBody">
        <p className="caseIntro">{p.description[+en]}</p>
        <aside>
          <Poster project={p} number={projectNumber(p)} />
          <small>{en ? 'Technologies' : 'Tecnologías'}</small>
          <p>{p.stack.join(' · ')}</p>
          <div className="sources">
            {links.map(([text, url]) => (
              <a key={text} href={url} target="_blank" rel="noreferrer">
                {text} <FiArrowUpRight />
              </a>
            ))}
          </div>
        </aside>
        <div className="copy">
          {p.overview && <p>{p.overview[+en]}</p>}
          <h2>{en ? 'How it works' : 'Cómo funciona'}</h2>
          <p>{p.workflow[+en]}</p>
          <h2>{en ? 'Implementation' : 'Implementación'}</h2>
          <p>{p.implementation[+en]}</p>
          {p.deployment && (
            <>
              <h2>{en ? 'Infrastructure & deployment' : 'Infraestructura y despliegue'}</h2>
              <p>{p.deployment[+en]}</p>
            </>
          )}
        </div>
      </div>
      <div className="adjacent">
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
