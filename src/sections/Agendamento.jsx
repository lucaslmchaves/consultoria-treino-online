import Icone from '../components/Icones.jsx'
import Revelar from '../components/Revelar.jsx'
import Secao from '../components/Secao.jsx'
import { agendaAberta, linkWhatsapp } from '../data/contato.js'
import { agendamento } from '../data/conteudo.js'

export default function Agendamento() {
  return (
    <Secao id="agendamento" chamada={agendamento.chamada} titulo={agendamento.titulo}>
      <Revelar className="cartao text-center">
        {agendaAberta ? (
          <>
            <p className="mx-auto max-w-md text-lg text-pretty text-suave">{agendamento.textoAberto}</p>
            <a className="botao botao-cheio mt-8" href={linkWhatsapp} target="_blank" rel="noreferrer">
              Chamar no WhatsApp
              <Icone nome="seta" />
            </a>
          </>
        ) : (
          <p className="font-titulo text-2xl">{agendamento.textoFechado}</p>
        )}
      </Revelar>
    </Secao>
  )
}
