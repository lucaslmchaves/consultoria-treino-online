// Linha de batimento, o sinal gráfico da marca.
export default function Pulso({ className = '' }) {
  return (
    <svg viewBox="0 0 240 48" fill="none" aria-hidden="true" className={className}>
      <path
        className="pulso"
        d="M2 26h62l9-18 14 34 11-26 8 10h132"
        pathLength="1"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
