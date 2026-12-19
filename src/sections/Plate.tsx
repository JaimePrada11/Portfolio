import { useEffect, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiPause, FiPlay } from 'react-icons/fi'
import skull from '../assets/cabeza.jpg'
import heart from '../assets/corazon.jpg'
import flower from '../assets/flor.jpg'

const plates = [
  [skull, 'Memoria', 'Memory'],
  [heart, 'Pulso', 'Pulse'],
  [flower, 'Origen', 'Origin'],
]
const controlClass =
  'text-[26px] py-1 px-2.5 max-[701px]:min-w-11 max-[701px]:min-h-11 justify-center max-[441px]:p-1.5 max-[441px]:text-[22px]'
const images = [
  'mask-[linear-gradient(black_73%,transparent_89%)] [transform:scale(1.12)_translateY(5.2%)] [filter:grayscale(1)_invert(1)_brightness(.69)_contrast(2.7)_brightness(.95)] light:[filter:grayscale(1)_brightness(1.25)_contrast(1.6)]',
  '[filter:grayscale(1)_contrast(1.18)_brightness(1.6)] light:[filter:grayscale(1)_invert(1)_contrast(1.45)]',
  'scale-[.86] [filter:grayscale(1)_invert(1)_contrast(1.95)] light:[filter:grayscale(1)_brightness(1.25)_contrast(1.6)]',
]
const interval = 6000
const motionPreference = '(prefers-reduced-motion: reduce)'

export default function Plate({ en }: { en: boolean }) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(
    () => !matchMedia(motionPreference).matches,
  )
  const [visible, setVisible] = useState(() => !document.hidden)
  useEffect(() => {
    const query = matchMedia(motionPreference)
    const pause = () => {
      if (query.matches) setPlaying(false)
    }
    const visibility = () => setVisible(!document.hidden)
    query.addEventListener('change', pause)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      query.removeEventListener('change', pause)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [])
  useEffect(() => {
    if (!playing || !visible) return
    const timer = setTimeout(
      () => setIndex((i) => (i + 1) % plates.length),
      interval,
    )
    return () => clearTimeout(timer)
  }, [index, playing, visible])
  const toggleLabel = playing
    ? en
      ? 'Pause slideshow'
      : 'Pausar presentación'
    : en
      ? 'Play slideshow'
      : 'Reproducir presentación'
  const number = String(index + 1).padStart(2, '0')
  return (
    <figure
      className="[grid-area:1/2/3/3] grid grid-rows-[1fr_auto] gap-[30px] max-[701px]:gap-2.5"
      aria-label={en ? 'Illustrations' : 'Ilustraciones'}
    >
      <div className="plate relative isolate overflow-hidden bg-surface min-h-[min(42vw,700px)] max-[701px]:min-h-0 max-[701px]:h-[clamp(75vw,49svh,min(104vw,480px))]">
        <div className="sun absolute aspect-square rounded-full bg-accent w-[68%] left-[22%] top-[51%] -translate-y-1/2 max-[701px]:w-[min(78%,390px)] max-[701px]:left-1/2 max-[701px]:-translate-x-1/2" />
        {plates.map(([src, es, english], i) => (
          <img
            key={src}
            className={
              images[i] +
              ' absolute inset-0 size-full object-contain mix-blend-screen light:mix-blend-multiply' +
              ' motion-safe:transition-opacity motion-safe:duration-700 ' +
              (i === index ? 'opacity-100' : 'opacity-0')
            }
            src={src}
            alt={en ? english : es}
            aria-hidden={index !== i}
          />
        ))}
        {[
          'top-0 left-0',
          'top-0 right-0',
          'bottom-0 left-0',
          'bottom-0 right-0',
        ].map((position) => (
          <i
            key={position}
            className={`absolute font-mono not-italic text-[22px] leading-none mix-blend-difference light:text-white ${position}`}
          >
            +
          </i>
        ))}
        <div className="scale absolute left-1 top-[32%] w-3 h-[33%] opacity-60 mix-blend-difference [background:repeating-linear-gradient(white_0_1px,transparent_1px_40px),repeating-linear-gradient(white_0_1px,transparent_1px_8px)_left/5px_100%_no-repeat]" />
        <div className="serial font-mono leading-[1.4] uppercase tracking-[.045em] absolute right-0 bottom-[10%] [writing-mode:vertical-rl] text-[11px] mix-blend-difference light:text-white">
          JP — RX / {number}
        </div>
      </div>
      <figcaption className="relative flex items-center h-[50px] border-t border-line pt-4 max-[701px]:text-[11px] max-[701px]:h-[42px] max-[701px]:border-0 max-[701px]:p-0">
        {playing && visible && (
          <div
            key={index}
            className="progress absolute left-0 -top-px h-0.5 w-full bg-accent origin-left animate-[progress_linear_forwards] motion-reduce:hidden"
            style={{ animationDuration: interval + 'ms' }}
          />
        )}
        <span className="mr-auto" aria-live={playing ? 'off' : 'polite'}>
          Fig. {number} &nbsp; — &nbsp; {plates[index][en ? 2 : 1]}
        </span>
        <button
          className={controlClass}
          aria-label={toggleLabel}
          title={toggleLabel}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <FiPause size={17} /> : <FiPlay size={17} />}
        </button>
        <button
          className={controlClass}
          aria-label={en ? 'Previous image' : 'Imagen anterior'}
          onClick={() => setIndex((index + plates.length - 1) % plates.length)}
        >
          <FiArrowLeft />
        </button>
        <button
          className={controlClass}
          aria-label={en ? 'Next image' : 'Siguiente imagen'}
          onClick={() => setIndex((index + 1) % plates.length)}
        >
          <FiArrowRight />
        </button>
      </figcaption>
    </figure>
  )
}
