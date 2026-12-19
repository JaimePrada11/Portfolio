import { projects } from './Info'
export const projectId = (p) => p.repo.split('/').at(-1)
export const projectNumber = (p) =>
  String(projects.indexOf(p) + 1).padStart(2, '0')
export const projectUrl = (p) =>
  './proyectos.html?proyecto=' + encodeURIComponent(projectId(p))
export const findProject = (id) => projects.find((p) => projectId(p) === id)
