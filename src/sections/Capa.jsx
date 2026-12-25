import Icone from '../components/Icones.jsx'
import Pulso from '../components/Pulso.jsx'
import { capa } from '../data/conteudo.js'

export default function Capa() {
  return (
    <section id="inicio" className="capa relative flex min-h-svh items-center overflow-hidden pt-24 pb-16">
      <div className="faixa text-center">
        <p className="entrada chamada">{capa.chamada}</p>
        <h1 className="entrada entrada-2 mx-auto mt-5 max-w-3xl font-titulo text-4xl leading-tight font-semibold text-balance sm:text-6xl">
          {capa.titulo} <em className="text-destaque">{capa.destaque}</em>
        </h1>
        <Pulso className="mx-auto mt-6 w-48 text-destaque sm:w-60" />
        <p className="entrada entrada-3 mx-auto mt-6 max-w-xl text-lg text-pretty text-suave">
          {capa.texto}
        </p>
        <div className="entrada entrada-4 mx-auto mt-10 flex max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
          <a className="botao botao-cheio" href="#agendamento">
            Agendar consultoria
            <Icone nome="seta" />
          </a>
          <a className="botao botao-contorno" href="#como-funciona">
            Como funciona
          </a>
        </div>
      </div>
    </section>
  )
}
