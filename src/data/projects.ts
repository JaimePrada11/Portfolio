import { projects, type ProjectData } from './Info'

export const projectId = (project: ProjectData) =>
  'id' in project ? project.id : project.repo.split('/').at(-1)!
export const projectNumber = (project: ProjectData) =>
  String(projects.indexOf(project) + 1).padStart(2, '0')
export const projectUrl = (project: ProjectData) =>
  '/proyectos/' + encodeURIComponent(projectId(project))
export const findProject = (id?: string | null) =>
  projects.find((p) => projectId(p).toLowerCase() === id?.toLowerCase())

export const projectTitle = (p: ProjectData, en: boolean) =>
  en && p.titleEn ? p.titleEn : p.title
