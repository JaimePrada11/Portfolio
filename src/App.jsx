import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Archive from './pages/Archive'
import Project from './pages/Project'
import { findProject } from './local/projects'
import './App.css'
const archive = ['proyectos', 'proyectos.html'].includes(
  location.pathname.split('/').filter(Boolean).at(-1),
)
const project = archive
  ? findProject(new URLSearchParams(location.search).get('proyecto'))
  : null
export default function App() {
  const [en, setEn] = useState(() => localStorage.getItem('lang') === 'en')
  useEffect(() => {
    document.documentElement.lang = en ? 'en' : 'es'
    localStorage.setItem('lang', document.documentElement.lang)
    document.title = archive
      ? (project?.title || (en ? 'Project archive' : 'Archivo de proyectos')) +
        ' — Jaime Prada'
      : en
        ? 'Jaime Prada — Full Stack, Automation & AI'
        : 'Jaime Prada — Full Stack, automatización e IA'
  }, [en])
  useEffect(() => {
    if (location.hash)
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: 'instant' })
  }, [])
  return (
    <>
      <Header archive={archive} en={en} toggle={() => setEn(!en)} />
      <main>
        {project ? (
          <Project p={project} en={en} />
        ) : archive ? (
          <Archive en={en} />
        ) : (
          <Home en={en} />
        )}
      </main>
      <Footer en={en} />
    </>
  )
}
