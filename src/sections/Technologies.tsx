import PaperSection from '../components/PaperSection'
import { technologies } from '../data/technologies'

export default function Technologies({ en }: { en: boolean }) {
  return (
    <PaperSection
      id="tecnologias"
      label={en ? '03 / Technical skills' : '03 / Habilidades técnicas'}
      title={en ? 'Technologies' : 'Tecnologías'}
      punctuation="."
    >
      {technologies.map(({ name, items }) => (
        <div
          className="tech-row grid items-center gap-y-5 min-[1161px]:grid-cols-[27%_1fr] border-solid border-0 border-t border-ink/40 py-[clamp(20px,2vw,34px)]"
          key={name[0]}
        >
          <h3 className="text-[clamp(22px,2.06vw,34px)] tracking-[-0.02em]">
            {name[+en]}
          </h3>
          <ul className="m-0 grid list-none grid-cols-2 gap-y-4 p-0 min-[600px]:grid-cols-3 min-[920px]:grid-cols-5">
            {items.map(([Icon, label]) => (
              <li
                key={label}
                className="flex items-center gap-2 text-[clamp(13px,1.1vw,18px)] font-[650] max-[381px]:gap-1.5 max-[381px]:text-xs"
              >
                <Icon
                  className="w-[clamp(22px,2vw,34px)] h-auto text-[var(--red-dark)]"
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
