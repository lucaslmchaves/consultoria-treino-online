import Icone from '../components/Icones.jsx'
import Revelar from '../components/Revelar.jsx'
import Secao from '../components/Secao.jsx'
import { servicos } from '../data/conteudo.js'

export default function Servicos() {
  return (
    <Secao id="servicos" chamada={servicos.chamada} titulo={servicos.titulo}>
      <ul className="grid gap-4 md:grid-cols-3">
        {servicos.itens.map((item, posicao) => (
          <li key={item.titulo}>
            <Revelar atraso={posicao * 100} className="h-full">
              <article className="cartao flex h-full gap-4 md:flex-col">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-destaque text-sobre-destaque">
                  <Icone nome={item.icone} className="size-6" />
                </span>
                <div>
                  <h3 className="font-titulo text-xl font-semibold">{item.titulo}</h3>
                  <p className="mt-2 text-pretty text-suave">{item.texto}</p>
                </div>
              </article>
            </Revelar>
          </li>
        ))}
      </ul>
    </Secao>
  )
}
