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
    <section
      id="projects"
      className="gallery pb-[6vw] border-b border-line max-[701px]:pb-[42px]"
    >
      <div className="banner bg-accent relative isolate overflow-hidden text-ink py-[3.6vw] max-[701px]:py-8 before:absolute before:inset-y-0 before:-right-[4%] before:left-[49%] before:-z-1 before:bg-[url(./assets/torax.avif)] before:bg-center before:bg-cover before:grayscale before:contrast-[1.6] before:mix-blend-multiply before:mask-[linear-gradient(90deg,transparent,#000_60%)] before:-rotate-12 before:scale-[1.4]">
        <div className="wrap">
          <small className="max-[701px]:text-[10px]">
            02 / {en ? 'Project archive' : 'Archivo de proyectos'}
          </small>
          <h2 className="text-[min(13.4vw,228px)] tracking-[-.04em] mt-[.1em] -ml-[.02em] max-[701px]:text-[15.5vw]">
            {en ? 'Projects' : 'Proyectos'}
          </h2>
        </div>
      </div>
      <div className="wrap">
        <div className="galleryTools flex items-center gap-5 mt-9 mb-7 max-[701px]:gap-2 max-[701px]:my-[18px]">
          <Link
            className="font-mono text-[14px] leading-[normal] uppercase border-b pb-[5px] mr-auto [&_svg]:text-[20px] max-[701px]:text-[11px]"
            to="/proyectos"
          >
            {en ? 'View all' : 'Ver todos'} ({projects.length}){' '}
            <FiArrowUpRight />
          </Link>
          <small className="text-muted max-[701px]:text-[11px]">
            {String(start + 1).padStart(2, '0')} /{' '}
            {String(projects.length).padStart(2, '0')}
          </small>
          <button
            className="text-[30px] p-[5px] max-[701px]:text-[25px]"
            onClick={() => slide(-1)}
            aria-label={en ? 'Previous project' : 'Proyecto anterior'}
          >
            <FiArrowLeft />
          </button>
          <button
            className="text-[30px] p-[5px] max-[701px]:text-[25px]"
            onClick={() => slide(1)}
            aria-label={en ? 'Next project' : 'Proyecto siguiente'}
          >
            <FiArrowRight />
          </button>
        </div>
        <div
          className="track grid grid-flow-col auto-cols-[calc((100%-4vw)/3)] gap-[2vw] overflow-x-auto snap-x snap-mandatory motion-safe:scroll-smooth [scrollbar-width:thin] [scrollbar-color:var(--red)_#333] pb-9 relative max-[901px]:auto-cols-[44%] max-[701px]:auto-cols-[83%] max-[701px]:gap-[5vw]"
          ref={track}
          onScroll={(e) =>
            setStart(
              Math.round(e.currentTarget.scrollLeft / step(e.currentTarget)),
            )
          }
        >
          {projects.map((project) => (
            <Link
              className="exhibit group block snap-start focus-visible:-outline-offset-3"
              key={projectUrl(project)}
              to={projectUrl(project)}
            >
              <Poster project={project} number={projectNumber(project)} />
              <h3 className="flex justify-between gap-2 mt-[22px] mb-3 text-[clamp(24px,2.8vw,54px)]">
                {projectTitle(project, en)}
                <FiArrowUpRight />
              </h3>
              <p className="text-muted max-w-[46ch]">
                {project.description[+en]}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
