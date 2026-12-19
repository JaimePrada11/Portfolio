import type { IconType } from 'react-icons'
import type { Translation } from './Info'
import { FaJava } from 'react-icons/fa'
import { FiCpu, FiDatabase, FiGitBranch, FiShare2 } from 'react-icons/fi'
import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiVite,
  SiSpringboot,
  SiPython,
  SiFastapi,
  SiNestjs,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiPandas,
  SiSqlalchemy,
  SiZoho,
  SiClaude,
  SiOpenai,
  SiGoogle,
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
  SiGithubactions,
} from 'react-icons/si'

export const technologies: {
  name: Translation
  items: [IconType, string][]
}[] = [
  {
    name: ['Lenguajes', 'Languages'],
    items: [
      [SiTypescript, 'TypeScript'],
      [SiJavascript, 'JavaScript'],
      [SiPython, 'Python'],
      [FaJava, 'Java'],
      [FiDatabase, 'SQL'],
    ],
  },
  {
    name: ['Frontend', 'Frontend'],
    items: [
      [SiReact, 'React'],
      [SiHtml5, 'HTML5'],
      [SiCss3, 'CSS'],
      [SiTailwindcss, 'Tailwind CSS'],
      [SiVite, 'Vite'],
    ],
  },
  {
    name: ['Backend', 'Backend'],
    items: [
      [SiNestjs, 'NestJS'],
      [SiNodedotjs, 'Node.js'],
      [SiSpringboot, 'Spring Boot'],
      [SiFastapi, 'FastAPI'],
      [SiExpress, 'Express'],
    ],
  },
  {
    name: ['Datos', 'Data'],
    items: [
      [SiPostgresql, 'PostgreSQL'],
      [SiMysql, 'MySQL'],
      [SiMongodb, 'MongoDB'],
      [SiPandas, 'pandas'],
      [SiSqlalchemy, 'SQLAlchemy'],
    ],
  },
  {
    name: ['Agentes y automatización', 'Agents & automation'],
    items: [
      [FiGitBranch, 'LangGraph'],
      [FiShare2, 'n8n'],
      [FiCpu, 'Rocketbot'],
      [SiZoho, 'Zoho CRM'],
    ],
  },
  {
    name: ['Desarrollo con IA', 'AI-assisted coding'],
    items: [
      [SiClaude, 'Claude'],
      [SiOpenai, 'Codex'],
      [SiGoogle, 'Antigravity'],
    ],
  },
  {
    name: ['Herramientas', 'Tools'],
    items: [
      [SiGit, 'Git'],
      [SiGithub, 'GitHub'],
      [SiDocker, 'Docker'],
      [SiPostman, 'Postman'],
      [SiGithubactions, 'GitHub Actions'],
    ],
  },
]
