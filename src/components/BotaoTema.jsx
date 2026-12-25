import { useTema } from '../hooks/useTema.js'
import Icone from './Icones.jsx'

export default function BotaoTema() {
  const { tema, alternar } = useTema()
  const rotulo = tema === 'escuro' ? 'Ativar modo claro' : 'Ativar modo escuro'

  return (
    <button type="button" className="botao-icone" onClick={alternar} aria-label={rotulo} title={rotulo}>
      <Icone nome={tema === 'escuro' ? 'sol' : 'lua'} />
    </button>
  )
}
