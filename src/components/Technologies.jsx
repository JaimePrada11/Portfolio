import { FaJava } from 'react-icons/fa'
import { FiCpu, FiGitBranch, FiShare2 } from 'react-icons/fi'
import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiSpringboot,
  SiPython,
  SiFastapi,
  SiPostgresql,
  SiMysql,
  SiPandas,
  SiSqlalchemy,
  SiZoho,
} from 'react-icons/si'

const groups = [
  {
    name: ['Frontend', 'Frontend'],
    items: [
      [SiReact, 'React'],
      [SiJavascript, 'JavaScript'],
      [SiHtml5, 'HTML5'],
      [SiTailwindcss, 'Tailwind CSS'],
    ],
  },
  {
    name: ['Backend', 'Backend'],
    items: [
      [FaJava, 'Java'],
      [SiSpringboot, 'Spring Boot'],
      [SiPython, 'Python'],
      [SiFastapi, 'FastAPI'],
    ],
  },
  {
    name: ['Datos', 'Data'],
    items: [
      [SiPostgresql, 'PostgreSQL'],
      [SiMysql, 'MySQL'],
      [SiPandas, 'pandas'],
      [SiSqlalchemy, 'SQLAlchemy'],
    ],
  },
  {
    name: ['IA y automatización', 'AI & automation'],
    items: [
      [FiShare2, 'n8n'],
      [FiCpu, 'Rocketbot'],
      [FiGitBranch, 'LangGraph'],
      [SiZoho, 'Zoho CRM'],
    ],
  },
]

export default function Technologies({ en }) {
  return (
    <section id="tecnologias" aria-labelledby="tech-title" className="paper">
      <div className="wrap">
        <div className="eyebrow">
          05 / {en ? 'Tools I use' : 'Herramientas que uso'}
        </div>
        <h2 id="tech-title" className="offerTitle">
          {en ? 'Technologies' : 'Tecnologías'}
          <span>.</span>
        </h2>
        {groups.map(({ name, items }) => (
          <div className="tech-row" key={name[0]}>
            <h3>{name[+en]}</h3>
            <ul className="m-0 grid list-none grid-cols-2 gap-y-5 p-0 md:grid-cols-4">
              {items.map(([Icon, label]) => (
                <li key={label} className="flex items-center gap-3">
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
