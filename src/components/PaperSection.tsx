import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  label: string
  title: string
  punctuation: '?' | '.'
  children: ReactNode
}

export default function PaperSection({
  id,
  label,
  title,
  punctuation,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={id + '-title'}
      className="paper bg-paper text-ink py-[6vw] max-[701px]:py-11"
    >
      <div className="wrap">
        <div className="eyebrow">{label}</div>
        <h2
          id={id + '-title'}
          className="mb-[4vw] text-[clamp(46px,7.6vw,128px)] tracking-[-0.035em] max-[701px]:mb-8 max-[701px]:text-[12vw]"
        >
          {title}
          <span className="text-accent">{punctuation}</span>
        </h2>
        {children}
      </div>
    </section>
  )
}
