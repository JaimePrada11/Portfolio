import { technologies } from '../local/technologies'

export default function Technologies({ en }) {
  return (
    <section id="tecnologias" aria-labelledby="tech-title" className="paper">
      <div className="wrap">
        <div className="eyebrow">
          03 / {en ? 'Technical skills' : 'Habilidades técnicas'}
        </div>
        <h2 id="tech-title" className="offerTitle">
          {en ? 'Technologies' : 'Tecnologías'}
          <span>.</span>
        </h2>
        {technologies.map(({ name, items }) => (
          <div className="tech-row" key={name[0]}>
            <h3>{name[+en]}</h3>
            <ul className="m-0 grid list-none grid-cols-2 gap-y-4 p-0 min-[600px]:grid-cols-3 min-[920px]:grid-cols-5">
              {items.map(([Icon, label]) => (
                <li key={label} className="flex items-center gap-2">
                  <Icon aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
