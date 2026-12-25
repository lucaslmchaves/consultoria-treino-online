import { marca } from '../data/conteudo.js'

export default function Marca({ grande = false }) {
  return (
    <span className="inline-flex flex-col leading-none">
      <span className={`font-titulo font-semibold ${grande ? 'text-4xl sm:text-5xl' : 'text-xl'}`}>
        {marca.nome}
      </span>
      <span
        className={`mt-1 tracking-[0.42em] text-suave uppercase ${grande ? 'text-xs' : 'text-[0.6rem]'}`}
      >
        {marca.assinatura}
      </span>
    </span>
  )
}
