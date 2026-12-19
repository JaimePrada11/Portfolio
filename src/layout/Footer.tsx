import { Asterisk } from '../components/Asterisk'
import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { FiArrowUp, FiArrowUpRight, FiCopy, FiCheck } from 'react-icons/fi'
import { email, github, linkedin } from '../data/Info'

function CopyEmail({ en }: { en: boolean }) {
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
      <a className="email-link border-b leading-[1.6]" href={'mailto:' + email}>
        {email}
      </a>
      <button
        className="copy-button size-10 justify-center text-crimson text-[18px]"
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

export default function Footer({ en }: { en: boolean }) {
  const { search } = useLocation()
  return (
    <footer
      className="bg-paper text-ink pt-[clamp(38px,5vw,90px)] pb-[22px] [--accent:var(--red-dark)]"
      id="contact"
      aria-label={en ? 'Contact' : 'Contacto'}
    >
      <div className="wrap">
        <div className="credits grid grid-cols-[1.3fr_1.15fr_.75fr_auto] items-center gap-[2.5vw] max-[1001px]:grid-cols-[1fr_1fr_auto] max-[1001px]:gap-y-8 max-[1001px]:gap-x-[18px] max-[641px]:grid-cols-[1fr_auto] max-[641px]:gap-y-7 max-[641px]:gap-x-2">
          <div className="identity flex flex-col items-start gap-[15px] max-[1001px]:col-span-2 max-[641px]:col-span-1 max-[641px]:gap-2.5">
            <Link
              to="/"
              className="signature font-display font-normal text-[clamp(40px,5.3vw,90px)] leading-none uppercase tracking-[-.045em] gap-[.06em] max-[641px]:text-[11vw]"
              aria-label="Jaime Prada"
            >
              Jaime Prada
              <Asterisk className="self-start mt-[.025em] size-[.49em]" />
            </Link>
            <small className="text-[12px] tracking-[.08em]">
              {en ? 'Portfolio' : 'Portafolio'} / © {new Date().getFullYear()}
            </small>
          </div>
          <div className="email-block text-[clamp(14px,1.26vw,21px)] font-[650] tracking-[-.02em] max-[641px]:col-span-full max-[641px]:text-[16px]">
            <h2 className="font-mono font-medium text-[12px] leading-[1.4] tracking-[.08em] text-[#5a5652] mb-2.5 max-[641px]:mb-0">
              {en ? 'Email' : 'Correo'}
            </h2>
            <CopyEmail en={en} />
          </div>
          <div className="profiles text-[clamp(14px,1.26vw,21px)] font-[650] tracking-[-.02em] max-[1001px]:col-[2/4] max-[641px]:col-span-full max-[641px]:text-[16px] [&_a]:h-10 [&_a]:gap-1 [&_svg]:text-crimson [&_svg]:text-[18px]">
            <h2 className="font-mono font-medium text-[12px] leading-[1.4] tracking-[.08em] text-[#5a5652] mb-2.5 max-[641px]:mb-0">
              {en ? 'Profiles' : 'Perfiles'}
            </h2>
            <div className="flex gap-5">
              <a href={github} target="_blank" rel="noreferrer">
                GitHub <FiArrowUpRight />
              </a>
              <a href={linkedin} target="_blank" rel="noreferrer">
                LinkedIn <FiArrowUpRight />
              </a>
            </div>
          </div>
          <Link
            to={{ search }}
            className="return-link bg-ink text-paper size-12 justify-center rounded-full text-[22px] hover:bg-crimson hover:text-white max-[1001px]:col-start-3 max-[1001px]:row-start-1 max-[641px]:col-start-2 max-[641px]:size-10"
            aria-label={en ? 'Back to top' : 'Volver arriba'}
          >
            <FiArrowUp />
          </Link>
        </div>
        <div
          className="print-edge flex items-center gap-4 mt-[3.4vw] font-mono text-[20px] [&_i]:not-italic max-[641px]:mt-[22px]"
          aria-hidden="true"
        >
          <i>+</i>
          <span className="flex-1 h-px bg-current" />
          <b className="w-[110px] h-6 bg-[repeating-linear-gradient(90deg,currentColor_0_2px,transparent_2px_4px,currentColor_4px_5px,transparent_5px_8px,currentColor_8px_13px,transparent_13px_14px,currentColor_14px_15px,transparent_15px_17px)]" />
          <i>+</i>
        </div>
      </div>
    </footer>
  )
}
