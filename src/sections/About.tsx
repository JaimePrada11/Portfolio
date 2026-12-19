import './about.css'
import { FiArrowUpRight } from 'react-icons/fi'
import { certificates } from '../data/Info'
import portrait from '../assets/me.jpg'
function Approach({ en }: { en: boolean }) {
  const principles = en
    ? [
        [
          'Critical thinking',
          'I start with a real example and look for the step where work slows down or information gets lost.',
        ],
        [
          'Teamwork',
          'I share early versions with the people who will use the tool and adapt the design to their feedback.',
        ],
        [
          'Attention to detail',
          'I check what happens when a field is empty, a record is duplicated or a connection fails.',
        ],
      ]
    : [
        [
          'Pensamiento crítico',
          'Parto de un caso real para entender en qué paso se pierde tiempo o información.',
        ],
        [
          'Trabajo en equipo',
          'Comparto avances con quienes van a usar la herramienta y ajusto el diseño según sus comentarios.',
        ],
        [
          'Atención al detalle',
          'Reviso qué ocurre cuando falta un dato, se repite un registro o falla una conexión.',
        ],
      ]
  return (
    <>
      <div id="como-trabajo" className="eyebrow">
        05 / {en ? 'How I work' : 'Cómo trabajo'}
      </div>
      <div className="principles grid grid-cols-1 gap-6 min-[941px]:grid-cols-3 min-[941px]:gap-[4vw]">
        {principles.map(([title, text], i) => (
          <article key={title}>
            <small>0{i + 1} /</small>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </>
  )
}
export default function About({ en }: { en: boolean }) {
  return (
    <section className="wrap bio" id="bio">
      <div className="eyebrow">04 / {en ? 'About me' : 'Sobre mí'}</div>
      <div className="story grid grid-cols-1 min-[701px]:grid-cols-[34%_1fr]">
        <img
          width="3000"
          height="4000"
          loading="lazy"
          alt="Jaime Prada"
          src={portrait}
        />
        <div>
          <h2>
            {en
              ? 'From biomedical equipment to software.'
              : 'De la biomedicina al software.'}
          </h2>
          <p>
            {en
              ? 'I trained in biomedical equipment maintenance. Today I develop web applications, connect systems with n8n and automate repetitive tasks with Rocketbot. I also build AI agents with LangGraph.'
              : 'Me formé en mantenimiento de equipos biomédicos. Hoy desarrollo aplicaciones web, conecto sistemas con n8n y automatizo tareas repetitivas con Rocketbot. También construyo agentes de IA con LangGraph.'}
          </p>
          <div className="certs">
            {certificates.map(([company, title, year, id]) => (
              <a
                key={id}
                href={'https://drive.google.com/file/d/' + id + '/view'}
                target="_blank"
                rel="noreferrer"
              >
                <small>
                  {company} / {year}
                </small>
                {title}
                <FiArrowUpRight />
              </a>
            ))}
          </div>
        </div>
      </div>
      <Approach en={en} />
    </section>
  )
}
