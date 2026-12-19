import PaperSection from '../components/PaperSection'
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
              className="discipline border-t border-ink/55 last:border-b"
              key={title[0]}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setPreview(i)
              }}
              onPointerLeave={() => setPreview(null)}
            >
              <h3>
                <button
                  className="w-full py-[22px] gap-[1.4vw] text-left uppercase text-[clamp(26px,3.15vw,56px)] hover:text-crimson [&_svg]:ml-auto [&_svg]:text-[.8em] aria-expanded:[&_svg]:text-crimson max-[701px]:gap-2.5 max-[701px]:py-5 max-[701px]:text-[clamp(20px,6.1vw,32px)]"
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
                  <small className="max-[701px]:text-[10px]">0{i + 1}</small>
                  {title[+en]}
                  {index === i ? <FiMinus /> : <FiPlus />}
                </button>
              </h3>
              <div
                className="answer pr-[1vw] pb-[26px] pl-[calc(1.4vw+17px)] max-[701px]:pl-[23px]"
                id={'offer-' + i}
                hidden={index !== i}
              >
                <p className="max-w-[49ch] text-[clamp(16px,1.3vw,22px)]">
                  {text[+en]}
                </p>
                <a
                  className="mt-5 font-mono text-[14px] leading-[normal] uppercase border-b pb-[5px] hover:text-crimson [&_svg]:text-xl"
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
