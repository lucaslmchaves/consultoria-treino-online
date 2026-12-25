import Revelar from '../components/Revelar.jsx'
import Secao from '../components/Secao.jsx'
import { contato } from '../data/contato.js'
import { sobre } from '../data/conteudo.js'

export default function Sobre() {
  return (
    <Secao id="sobre" chamada={sobre.chamada} titulo={sobre.titulo}>
      <Revelar className="cartao grid items-center gap-8 md:grid-cols-[14rem_1fr]">
        <div
          className="retrato mx-auto grid aspect-square w-40 place-items-center rounded-full font-titulo text-5xl md:w-full"
          aria-hidden="true"
        >
          {sobre.iniciais}
        </div>
        <div className="text-center md:text-left">
          <h3 className="font-titulo text-2xl font-semibold">{sobre.nome}</h3>
          {contato.cref && <p className="mt-1 text-sm text-suave">CREF {contato.cref}</p>}
          <p className="mt-4 text-lg text-pretty text-suave">{sobre.texto}</p>
          <dl className="mt-8 grid gap-3 sm:grid-cols-3">
            {sobre.dados.map((dado) => (
              <div key={dado.rotulo} className="rounded-2xl border border-linha px-4 py-3">
                <dt className="text-xs tracking-widest text-suave uppercase">{dado.rotulo}</dt>
                <dd className="mt-1 font-semibold">{dado.valor}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Revelar>
    </Secao>
  )
}
