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
    <figure aria-label={en ? 'Illustrations' : 'Ilustraciones'}>
      <div className="plate relative isolate overflow-hidden">
        <div className="sun" />
        {plates.map(([src, es, english], i) => (
          <img
            key={src}
            className={
              'plate-' +
              i +
              ' motion-safe:transition-opacity motion-safe:duration-700 ' +
              (i === index ? 'opacity-100' : 'opacity-0')
            }
            src={src}
            alt={en ? english : es}
            aria-hidden={index !== i}
          />
        ))}
        <i>+</i>
        <i>+</i>
        <i>+</i>
        <i>+</i>
        <div className="scale" />
        <div className="serial">JP — RX / {number}</div>
      </div>
      <figcaption className="relative flex items-center">
        {playing && visible && (
          <div
            key={index}
            className="progress"
            style={{ animationDuration: interval + 'ms' }}
          />
        )}
        <span className="mr-auto" aria-live={playing ? 'off' : 'polite'}>
          Fig. {number} &nbsp; — &nbsp; {plates[index][en ? 2 : 1]}
        </span>
        <button
          aria-label={toggleLabel}
          title={toggleLabel}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <FiPause size={17} /> : <FiPlay size={17} />}
        </button>
        <button
          aria-label={en ? 'Previous image' : 'Imagen anterior'}
          onClick={() => setIndex((index + plates.length - 1) % plates.length)}
        >
          <FiArrowLeft />
        </button>
        <button
          aria-label={en ? 'Next image' : 'Siguiente imagen'}
          onClick={() => setIndex((index + 1) % plates.length)}
        >
          <FiArrowRight />
        </button>
      </figcaption>
    </figure>
  )
}
