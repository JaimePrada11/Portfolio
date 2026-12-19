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
      <a
        className="underline underline-offset-4 decoration-1"
        href={'mailto:' + email}
      >
        {email}
      </a>
      <button
        className="size-10 justify-center"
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
    <footer id="contact" className="bg-accent text-ink">
      <div className="wrap">
        <div className="flex items-center justify-between pt-9 font-mono text-xs uppercase tracking-widest">
          <span className="flex items-center gap-3">
            <span className="size-2 bg-ink" />
            {en ? 'Contact' : 'Contacto'}
          </span>
          <a href="#" className="group">
            {en ? 'Back to top' : 'Volver arriba'}{' '}
            <FiArrowUp className="size-5 motion-safe:transition-transform group-hover:-translate-y-1" />
          </a>
        </div>
        <div className="flex items-center justify-between gap-4 pt-10 pb-14 md:pt-14 md:pb-20">
          <div>
            <a
              href={'mailto:' + email}
              className="group font-display text-[16vw] md:text-[min(12.6vw,13rem)] leading-none tracking-[-0.035em] uppercase"
            >
              {en ? 'Let’s talk' : 'Hablemos'}
              <FiArrowUpRight className="size-[0.85em] motion-safe:transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
            <div className="mt-5 text-[clamp(14px,2vw,32px)] tracking-tight">
              <CopyEmail en={en} />
            </div>
          </div>
          <svg
            className="hidden w-[24%] md:block"
            viewBox="-120 -120 240 240"
            aria-hidden="true"
          >
            {Array.from({ length: 40 }, (_, i) => (
              <ellipse
                key={i}
                transform={'rotate(' + i * 9 + ')'}
                cy="-50"
                rx="31"
                ry="63"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.15"
              />
            ))}
          </svg>
        </div>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-solid border-x-0 border-b-0 border-ink/65 py-7 font-mono text-xs uppercase tracking-wider">
          <span className="mr-auto max-sm:w-full">
            © {new Date().getFullYear()} Jaime Prada
          </span>
          <a href={github} target="_blank" rel="noreferrer">
            GitHub <FiArrowUpRight size={17} />
          </a>
          <a href={linkedin} target="_blank" rel="noreferrer">
            LinkedIn <FiArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </footer>
  )
}
