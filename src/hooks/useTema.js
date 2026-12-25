import { useState } from 'react'
import { flushSync } from 'react-dom'

const CORES = { claro: '#f5f3ec', escuro: '#0b1210' }

function aplicar(tema) {
  document.documentElement.dataset.tema = tema
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', CORES[tema])
  try {
    localStorage.setItem('tema', tema)
  } catch {
    // Sem armazenamento, a escolha vale só para esta visita.
  }
}

export function useTema() {
  const [tema, setTema] = useState(() => document.documentElement.dataset.tema || 'escuro')

  // A nova cor se abre em círculo a partir do botão, quando o navegador permite.
  function alternar(evento) {
    const proximo = tema === 'escuro' ? 'claro' : 'escuro'
    const trocar = () => {
      flushSync(() => setTema(proximo))
      aplicar(proximo)
    }

    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || semMovimento) {
      trocar()
      return
    }

    const caixa = evento.currentTarget.getBoundingClientRect()
    const x = caixa.left + caixa.width / 2
    const y = caixa.top + caixa.height / 2
    const raio = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

    document.startViewTransition(trocar).ready.then(
      () => {
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${raio}px at ${x}px ${y}px)`] },
          { duration: 500, easing: 'ease-out', pseudoElement: '::view-transition-new(root)' },
        )
      },
      // A transição pode ser cancelada pelo navegador; o tema já foi trocado.
      () => {},
    )
  }

  return { tema, alternar }
}
