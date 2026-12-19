import { useLayoutEffect } from 'react'
import {
  Routes,
  Route,
  Navigate,
  useLocation,
  useMatch,
} from 'react-router-dom'
import Header from './layout/Header'
import Footer from './layout/Footer'
import Home from './pages/Home'
import Archive from './pages/Archive'
import Project from './pages/Project'
import { projectTitle, findProject, projectUrl } from './data/projects'
import { usePreferences } from './hooks/usePreferences'

export default function App() {
  const prefs = usePreferences()
  const { en } = prefs
  const { pathname, hash, search, key, state } = useLocation()
  const match = useMatch('/proyectos/:id')
  const project = findProject(match?.params.id)
  const legacy = findProject(new URLSearchParams(search).get('proyecto'))
  const archive = pathname.startsWith('/proyectos')
  useLayoutEffect(() => {
    document.title = archive
      ? ((project && projectTitle(project, en)) ||
          (en ? 'Project archive' : 'Archivo de proyectos')) + ' — Jaime Prada'
      : en
        ? 'Jaime Prada — Full Stack, Automation & AI'
        : 'Jaime Prada — Full Stack, automatización e IA'
  }, [archive, project, en])
  useLayoutEffect(() => {
    if (state?.preserveScroll) return
    const target = document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key, state])
  return (
    <>
      <Header {...prefs} />
      <main>
        <Routes>
          <Route path="/" element={<Home en={en} />} />
          <Route
            path="/proyectos"
            element={
              legacy ? (
                <Navigate replace to={projectUrl(legacy)} />
              ) : (
                <Archive en={en} />
              )
            }
          />
          <Route
            path="/proyectos/:id"
            element={
              project ? (
                <Project p={project} en={en} />
              ) : (
                <Navigate replace to="/proyectos" />
              )
            }
          />
          <Route
            path="/proyectos.html"
            element={
              <Navigate
                replace
                to={legacy ? projectUrl(legacy) : '/proyectos'}
              />
            }
          />
          <Route path="*" element={<Navigate replace to="/" />} />
        </Routes>
      </main>
      <Footer en={en} />
    </>
  )
}
