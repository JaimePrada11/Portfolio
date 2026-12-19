import ContactWave from './ContactWave'
import { useState, useEffect } from 'react'
import { FiArrowUp, FiArrowUpRight, FiCopy, FiCheck } from 'react-icons/fi'
import { email, github, linkedin } from '../local/Info'

function CopyEmail({ en }) {
  const [state, setState] = useState('idle')
  useEffect(() => {
    if (state === 'idle') return
    const timer = setTimeout(() => setState('idle'), 2600)
    return () => clearTimeout(timer)
  }, [state])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setState('copied')
    } catch {
      setState('manual')
    }
  }
  return (
    <div className="relative flex items-center gap-3">
      <a className="email-link" href={'mailto:' + email}>
        {email}
      </a>
      <button
        className="copy-button size-10 justify-center"
        aria-label={en ? 'Copy email' : 'Copiar correo'}
        onClick={copy}
      >
        {state === 'copied' ? <FiCheck /> : <FiCopy />}
      </button>
      <span
        className="absolute top-full left-0 font-mono text-xs"
        role="status"
      >
        {state === 'copied'
          ? en
            ? 'Copied'
            : 'Correo copiado'
          : state === 'manual'
            ? en
              ? 'Select the email to copy it'
              : 'Selecciona el correo para copiarlo'
            : ''}
      </span>
    </div>
  )
}

export default function Footer({ en }) {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact-panel">
          <ContactWave />
          <div className="relative">
            <div className="eyebrow">{en ? 'Contact' : 'Contacto'}</div>
            <h2>
              {en ? 'Have a project' : '¿Tienes un proyecto'}
              <span className="text-accent">?</span>
            </h2>
            <div className="contact-email">
              <CopyEmail en={en} />
            </div>
          </div>
        </div>
        <div className="contact-base">
          <a className="mark" href="./" aria-label="Jaime Prada">
            JP<span>.</span>
          </a>
          <small>© {new Date().getFullYear()} Jaime Prada</small>
          <div className="flex items-center gap-6">
            <a href={github} target="_blank" rel="noreferrer">
              GitHub <FiArrowUpRight />
            </a>
            <a href={linkedin} target="_blank" rel="noreferrer">
              LinkedIn <FiArrowUpRight />
            </a>
          </div>
          <a
            href="#"
            className="return-link"
            aria-label={en ? 'Back to top' : 'Volver arriba'}
          >
            <FiArrowUp />
          </a>
        </div>
      </div>
    </footer>
  )
}
