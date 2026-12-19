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
          <article className="border-t border-line pt-[22px]" key={title}>
            <small className="text-active">0{i + 1} /</small>
            <h3 className="my-4 text-[clamp(26px,2.55vw,44px)]">{title}</h3>
            <p className="text-muted max-w-[42ch] max-[941px]:max-w-[65ch]">
              {text}
            </p>
          </article>
        ))}
      </div>
    </>
  )
}
export default function About({ en }: { en: boolean }) {
  return (
    <section className="wrap bio py-[6vw] max-[701px]:py-11" id="bio">
      <div className="eyebrow">04 / {en ? 'About me' : 'Sobre mí'}</div>
      <div className="story gap-[8vw] mb-[8vw] max-[901px]:gap-[4vw] max-[701px]:gap-[34px] max-[701px]:mb-[52px] grid grid-cols-1 min-[701px]:grid-cols-[34%_1fr]">
        <img
          className="w-full grayscale h-auto max-h-[650px] object-cover max-[701px]:h-[85vw] max-[701px]:object-[50%_30%]"
          width="3000"
          height="4000"
          loading="lazy"
          alt="Jaime Prada"
          src={portrait}
        />
        <div>
          <h2 className="text-[clamp(44px,6vw,102px)] tracking-[-.02em]">
            {en
              ? 'From biomedical equipment to software.'
              : 'De la biomedicina al software.'}
          </h2>
          <p className="max-w-[62ch] text-[18px] text-muted my-6">
            {en
              ? 'I trained in biomedical equipment maintenance. Today I develop web applications, connect systems with n8n and automate repetitive tasks with Rocketbot. I also build AI agents with LangGraph.'
              : 'Me formé en mantenimiento de equipos biomédicos. Hoy desarrollo aplicaciones web, conecto sistemas con n8n y automatizo tareas repetitivas con Rocketbot. También construyo agentes de IA con LangGraph.'}
          </p>
          <div className="certs">
            {certificates.map(([company, title, year, id]) => (
              <a
                className="flex border-t border-line py-5 gap-[25px] max-[901px]:flex-wrap max-[901px]:gap-3"
                key={id}
                href={'https://drive.google.com/file/d/' + id + '/view'}
                target="_blank"
                rel="noreferrer"
              >
                <small className="min-w-[130px] max-[901px]:w-full">
                  {company} / {year}
                </small>
                {title[+en]}
                <FiArrowUpRight className="ml-auto" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <Approach en={en} />
    </section>
  )
}
