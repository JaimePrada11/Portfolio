import { FiArrowUpRight, FiArrowRight, FiArrowLeft } from 'react-icons/fi'
import { projects, github } from '../local/Info'
import { projectNumber, projectUrl } from '../local/projects'
import { Poster } from '../components/Poster'
export default function Project({ p, en }) {
  const index = projects.indexOf(p)
  const next = projects[(index + 1) % projects.length]
  const prev = projects[(index + projects.length - 1) % projects.length]
  const links = [
    [
      p.backend ? 'Frontend' : 'GitHub',
      p.repo.startsWith('https') ? p.repo : github + '/' + p.repo,
    ],
    ['Backend', p.backend && github + '/' + p.backend],
    [en ? 'Open site' : 'Abrir sitio', p.demo],
    [
      p.resource?.label[+en],
      p.resource && github + '/' + p.repo + '/' + p.resource.path,
    ],
  ]
  return (
    <article className="case wrap">
      <div className="caseTop">
        <a href="./proyectos.html">
          <FiArrowLeft />
          {en ? 'All projects' : 'Todos los proyectos'}
        </a>
        <small>
          {projectNumber(p)} / {projects.length}
        </small>
      </div>
      <h1>{p.title}</h1>
      <div className="caseBody">
        <aside>
          <Poster project={p} number={projectNumber(p)} />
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
