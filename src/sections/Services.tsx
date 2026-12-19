import PaperSection from '../components/PaperSection'
import './services.css'
import { useState } from 'react'
import { FiArrowUpRight, FiPlus, FiMinus } from 'react-icons/fi'
import { email } from '../data/Info'

import Diagram from './Diagram'
import { offers } from '../data/services'
export function Services({ en }: { en: boolean }) {
  const [index, setIndex] = useState(0)
  const [preview, setPreview] = useState<number | null>(null)
  return (
    <PaperSection
      id="work"
      label={en ? '01 / Services' : '01 / Servicios'}
      title={en ? 'How can I help' : '¿En qué puedo ayudarte'}
      punctuation="?"
    >
      <div className="studio grid items-start grid-cols-[40%_54%] gap-[6%] max-[901px]:grid-cols-[36%_60%] max-[901px]:gap-[4%] max-[701px]:block">
        <Diagram index={preview ?? Math.max(0, index)} />
        <div>
          {offers.map(({ title, text }, i) => (
            <article
              className="discipline"
              key={title[0]}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setPreview(i)
              }}
              onPointerLeave={() => setPreview(null)}
            >
              <h3>
                <button
                  aria-expanded={index === i}
                  aria-controls={'offer-' + i}
                  onFocus={(e) => {
                    if (e.target.matches(':focus-visible')) setPreview(i)
                  }}
                  onBlur={() => setPreview(null)}
                  onClick={() => {
                    setPreview(null)
                    setIndex(index === i ? -1 : i)
                  }}
                >
                  <small>0{i + 1}</small>
                  {title[+en]}
                  {index === i ? <FiMinus /> : <FiPlus />}
                </button>
              </h3>
              <div className="answer" id={'offer-' + i} hidden={index !== i}>
                <p>{text[+en]}</p>
                <a
                  href={
                    'mailto:' +
                    email +
                    '?subject=' +
                    encodeURIComponent(title[+en])
                  }
                >
                  {en ? 'Contact me' : 'Escríbeme'} <FiArrowUpRight />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </PaperSection>
  )
}
