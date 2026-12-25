import Revelar from './Revelar.jsx'

// Todas as seções usam o mesmo espaçamento e o mesmo cabeçalho.
export default function Secao({ id, chamada, titulo, children }) {
  return (
    <section id={id} className="py-16 sm:py-24" aria-labelledby={`${id}-titulo`}>
      <div className="faixa">
        <Revelar>
          <p className="chamada">{chamada}</p>
          <h2 id={`${id}-titulo`} className="mt-3 font-titulo text-3xl font-semibold text-balance sm:text-4xl">
            {titulo}
          </h2>
        </Revelar>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}
