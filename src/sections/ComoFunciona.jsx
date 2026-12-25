import Revelar from '../components/Revelar.jsx'
import Secao from '../components/Secao.jsx'
import { etapas } from '../data/conteudo.js'

export default function ComoFunciona() {
  return (
    <Secao id="como-funciona" chamada={etapas.chamada} titulo={etapas.titulo}>
      <ol className="grid gap-4 md:grid-cols-3">
        {etapas.itens.map((etapa, posicao) => (
          <li key={etapa.titulo}>
            <Revelar atraso={posicao * 100} className="h-full">
              <div className="cartao h-full">
                <span className="font-titulo text-4xl text-destaque" aria-hidden="true">
                  {String(posicao + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-titulo text-xl font-semibold">{etapa.titulo}</h3>
                <p className="mt-2 text-pretty text-suave">{etapa.texto}</p>
              </div>
            </Revelar>
          </li>
        ))}
      </ol>
    </Secao>
  )
}
