import { useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi'
import { projects } from '../local/Info'
import { projectNumber, projectUrl } from '../local/projects'
import { Poster } from './Poster'

export default function Gallery({ en }) {
  const track = useRef(null)
  const [start, setStart] = useState(0)
  const step = () =>
    track.current.children.length > 1
      ? track.current.children[1].offsetLeft -
        track.current.children[0].offsetLeft
      : 1
  function slide(delta) {
    const el = track.current
    const end = el.scrollWidth - el.clientWidth
    const target = el.scrollLeft + step() * delta
    el.scrollTo({
      left:
        delta < 0 && el.scrollLeft <= 1
          ? end
          : delta > 0 && el.scrollLeft >= end - 1
            ? 0
            : Math.max(0, Math.min(end, target)),
    })
  }
  return (
    <section id="projects" className="gallery">
      <div className="banner">
        <div className="wrap">
          <small>02 / {en ? 'Project archive' : 'Archivo de proyectos'}</small>
          <h2>{en ? 'Projects' : 'Proyectos'}</h2>
        </div>
      </div>
      <div className="wrap">
        <div className="galleryTools">
          <a href="./proyectos.html">
            {en ? 'View all' : 'Ver todos'} ({projects.length}){' '}
            <FiArrowUpRight />
          </a>
          <small>
            {String(start + 1).padStart(2, '0')} /{' '}
            {String(projects.length).padStart(2, '0')}
          </small>
          <button
            onClick={() => slide(-1)}
            aria-label={en ? 'Previous project' : 'Proyecto anterior'}
          >
            <FiArrowLeft />
          </button>
          <button
            onClick={() => slide(1)}
            aria-label={en ? 'Next project' : 'Proyecto siguiente'}
          >
            <FiArrowRight />
          </button>
        </div>
        <div
          className="track"
          ref={track}
          onScroll={(e) =>
            setStart(Math.round(e.currentTarget.scrollLeft / step()))
          }
        >
          {projects.map((project) => (
            <a
              className="exhibit"
              key={project.repo}
              href={projectUrl(project)}
            >
              <Poster project={project} number={projectNumber(project)} />
              <h3>
                {project.title}
                <FiArrowUpRight />
              </h3>
              <p>{project.description[+en]}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
