import { useState } from 'react'
import { FiArrowUpRight, FiPlus, FiMinus } from 'react-icons/fi'
import { email } from '../local/Info'

import Diagram from './Diagram'
import { offers } from '../local/services'
export function Services({ en }) {
  const [index, setIndex] = useState(0)
  const [preview, setPreview] = useState(null)
  return (
    <>
      <div className="eyebrow">01 / {en ? 'Services' : 'Servicios'}</div>
      <h2 className="offerTitle">
        {en ? 'How can I help' : '¿En qué puedo ayudarte'}
        <span>?</span>
      </h2>
      <div className="studio grid items-start grid-cols-[40%_54%] gap-[6%] max-[901px]:grid-cols-[36%_60%] max-[901px]:gap-[4%] max-[701px]:block">
        <Diagram index={preview ?? Math.max(0, index)} />
        <div>
          {offers.map(({ title, text, tools }, i) => (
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
                <small>{tools}</small>
                <a
                  href={
                    'mailto:' +
                    email +
                    '?subject=' +
                    encodeURIComponent(title[+en])
                  }
                >
                  {en ? 'Let’s talk' : 'Hablemos'} <FiArrowUpRight />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  )
}
