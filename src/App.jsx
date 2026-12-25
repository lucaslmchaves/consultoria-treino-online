import { useEffect } from 'react'

import Abertura from './components/Abertura.jsx'
import Cabecalho from './components/Cabecalho.jsx'
import Agendamento from './sections/Agendamento.jsx'
import Capa from './sections/Capa.jsx'
import ComoFunciona from './sections/ComoFunciona.jsx'
import Rodape from './sections/Rodape.jsx'
import Servicos from './sections/Servicos.jsx'
import Sobre from './sections/Sobre.jsx'

export default function App() {
  // Um link direto para uma seção precisa rolar depois que a página é montada.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <>
      <Abertura />
      <Cabecalho />
      <main>
        <Capa />
        <Sobre />
        <Servicos />
        <ComoFunciona />
        <Agendamento />
      </main>
      <Rodape />
    </>
  )
}
