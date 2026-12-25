import { useEffect, useState } from 'react'

import Marca from './Marca.jsx'
import Pulso from './Pulso.jsx'

// Aparece uma vez por visita e pode ser pulada com um toque.
export default function Abertura() {
  const [visivel, setVisivel] = useState(
    () => document.documentElement.dataset.abertura === 'sim',
  )

  useEffect(() => {
    try {
      sessionStorage.setItem('abertura', 'vista')
    } catch {
      // Sem armazenamento, a abertura volta a aparecer na próxima visita.
    }
  }, [])

  if (!visivel) return null

  return (
    <div
      className="abertura fixed inset-0 z-50 grid place-items-center bg-fundo"
      onClick={() => setVisivel(false)}
      onAnimationEnd={(evento) => evento.target === evento.currentTarget && setVisivel(false)}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-6 text-center">
        <Pulso className="w-60 text-destaque" />
        <div className="abertura-marca">
          <Marca grande />
        </div>
      </div>
    </div>
  )
}
