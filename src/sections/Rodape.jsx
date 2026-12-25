import Marca from '../components/Marca.jsx'
import { linkInstagram } from '../data/contato.js'
import { marca } from '../data/conteudo.js'

export default function Rodape() {
  return (
    <footer className="rodape border-t border-linha py-10">
      <div className="faixa flex flex-col items-center gap-4 text-center text-sm text-suave">
        <Marca />
        {linkInstagram && (
          <a className="underline underline-offset-4" href={linkInstagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
        )}
        <p>
          © {new Date().getFullYear()} {marca.assinatura} {marca.nome}
        </p>
      </div>
    </footer>
  )
}
