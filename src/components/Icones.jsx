const desenhos = {
  plano: <path d="M9 4h6v3H9zM9 5H6v15h12V5h-3M9 12h6M9 16h4" />,
  evolucao: <path d="M4 19h16M5 15l5-5 3 3 6-7M15 6h4v4" />,
  video: <path d="M4 7h11v10H4zM15 11l5-3v8l-5-3" />,
  sol: (
    <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19" />
  ),
  lua: <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />,
  menu: <path d="M4 8h16M4 16h16" />,
  fechar: <path d="M6 6l12 12M18 6 6 18" />,
  seta: <path d="M5 12h14M13 6l6 6-6 6" />,
}

export default function Icone({ nome, className = 'size-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {desenhos[nome]}
    </svg>
  )
}
