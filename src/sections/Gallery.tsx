import './gallery.css'
import { Link } from 'react-router-dom'
import { useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi'
import { projects } from '../data/Info'
import { projectTitle, projectNumber, projectUrl } from '../data/projects'
import { Poster } from '../components/Poster'

export default function Gallery({ en }: { en: boolean }) {
  const track = useRef<HTMLDivElement>(null)
  const [start, setStart] = useState(0)
  function step(el: HTMLDivElement) {
    const [first, second] = Array.from(el.children) as HTMLElement[]
    return second ? second.offsetLeft - first.offsetLeft : 1
  }
  function slide(delta: number) {
    const el = track.current
    if (!el) return
    const end = el.scrollWidth - el.clientWidth
    const target = el.scrollLeft + step(el) * delta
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
          <Link to="/proyectos">
            {en ? 'View all' : 'Ver todos'} ({projects.length}){' '}
            <FiArrowUpRight />
          </Link>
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
            setStart(
              Math.round(e.currentTarget.scrollLeft / step(e.currentTarget)),
            )
          }
        >
          {projects.map((project) => (
            <Link
              className="exhibit"
              key={projectUrl(project)}
              to={projectUrl(project)}
            >
              <Poster project={project} number={projectNumber(project)} />
              <h3>
                {projectTitle(project, en)}
                <FiArrowUpRight />
              </h3>
              <p>{project.description[+en]}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
