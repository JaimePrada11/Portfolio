export function Asterisk({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      className={`inline-block fill-accent ${className}`}
    >
      <path d="M43 0H57V33L80 10 90 20 67 43H100V57H67L90 80 80 90 57 67V100H43V67L20 90 10 80 33 57H0V43H33L10 20 20 10 43 33Z" />
    </svg>
  )
}
