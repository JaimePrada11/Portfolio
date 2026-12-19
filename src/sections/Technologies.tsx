import { useState } from 'react'
import { FiPlus, FiMinus } from 'react-icons/fi'
import PaperSection from '../components/PaperSection'
import { technologies } from '../data/technologies'

export default function Technologies({ en }: { en: boolean }) {
  const [active, setActive] = useState<number | null>(0)
  return (
    <PaperSection
      id="tecnologias"
      label={en ? '03 / Technical skills' : '03 / Habilidades técnicas'}
      title={en ? 'Technologies' : 'Tecnologías'}
      punctuation="."
    >
      {technologies.map(({ name, items }, index) => (
        <div
          className="tech-row grid items-center min-[701px]:gap-y-5 min-[1161px]:grid-cols-[27%_1fr] border-solid border-0 border-t border-ink/40 min-[701px]:py-[clamp(20px,2vw,34px)]"
          key={name[0]}
        >
          <h3 className="text-[clamp(22px,2.06vw,34px)] tracking-[-0.02em]">
            <span className="max-[701px]:hidden">{name[+en]}</span>
            <button
              className="w-full min-h-14 text-left uppercase min-[701px]:hidden"
              aria-controls={'tech-' + index}
              aria-expanded={active === index}
              onClick={() => setActive(active === index ? null : index)}
            >
              <span className="font-mono text-xs text-[var(--red-dark)] mr-1">
                {String(index + 1).padStart(2, '0')}
              </span>
              {name[+en]}
              <span className="ml-auto flex text-[var(--red-dark)]">
                {active === index ? <FiMinus /> : <FiPlus />}
              </span>
            </button>
          </h3>
          <ul
            id={'tech-' + index}
            className={`m-0 grid list-none grid-cols-3 gap-y-5 p-0 max-[701px]:pt-2 max-[701px]:pb-6 min-[920px]:grid-cols-4 min-[1400px]:grid-cols-5 ${active === index ? '' : 'max-[701px]:hidden'}`}
          >
            {items.map(([Icon, label]) => (
              <li
                key={label}
                className="flex items-center gap-2 text-[clamp(13px,1.1vw,18px)] font-[650] max-[701px]:flex-col max-[701px]:text-center max-[701px]:text-xs"
              >
                <Icon
                  className="w-[clamp(22px,2vw,34px)] max-[701px]:size-7 h-auto text-[var(--red-dark)]"
                  aria-hidden="true"
                />
                {label}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </PaperSection>
  )
}
