import { useEffect, useRef, useState } from 'react'

// Mostra o conteúdo suavemente quando ele entra na tela.
export default function Revelar({ children, className = '', atraso = 0 }) {
  const elemento = useRef(null)
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return
        setVisivel(true)
        observador.disconnect()
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    observador.observe(elemento.current)
    return () => observador.disconnect()
  }, [])

  return (
    <div
      ref={elemento}
      className={`revelar ${visivel ? 'revelado' : ''} ${className}`}
      style={{ transitionDelay: `${atraso}ms` }}
    >
      {children}
    </div>
  )
}
