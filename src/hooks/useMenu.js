import { useCallback, useEffect, useState } from 'react'

// Abrir o menu cria uma entrada no histórico, para o "voltar" do celular fechá-lo.
export function useMenu() {
  const [aberto, setAberto] = useState(false)

  const abrir = useCallback(() => {
    window.history.pushState({ menu: true }, '')
    setAberto(true)
  }, [])

  const fechar = useCallback(() => {
    if (window.history.state?.menu) window.history.back()
    else setAberto(false)
  }, [])

  const irPara = useCallback((evento, id) => {
    evento.preventDefault()
    window.history.replaceState(null, '', `#${id}`)
    setAberto(false)
    document.getElementById(id)?.scrollIntoView()
  }, [])

  useEffect(() => {
    if (window.history.state?.menu) window.history.replaceState(null, '')

    const aoNavegar = () => setAberto(Boolean(window.history.state?.menu))
    window.addEventListener('popstate', aoNavegar)
    return () => window.removeEventListener('popstate', aoNavegar)
  }, [])

  useEffect(() => {
    if (!aberto) return undefined

    const telaGrande = window.matchMedia('(min-width: 48rem)')
    const aoTeclar = (evento) => evento.key === 'Escape' && fechar()
    const aoAlargar = (evento) => evento.matches && fechar()

    window.addEventListener('keydown', aoTeclar)
    telaGrande.addEventListener('change', aoAlargar)
    return () => {
      window.removeEventListener('keydown', aoTeclar)
      telaGrande.removeEventListener('change', aoAlargar)
    }
  }, [aberto, fechar])

  return { aberto, abrir, fechar, irPara }
}
