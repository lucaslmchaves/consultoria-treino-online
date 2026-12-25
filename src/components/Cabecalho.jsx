import { menu } from '../data/conteudo.js'
import { useMenu } from '../hooks/useMenu.js'
import BotaoTema from './BotaoTema.jsx'
import Icone from './Icones.jsx'
import Marca from './Marca.jsx'

export default function Cabecalho() {
  const { aberto, abrir, fechar, irPara } = useMenu()

  return (
    <header className="cabecalho fixed inset-x-0 top-0 z-40 border-b border-linha bg-fundo/85 backdrop-blur">
      <div className="faixa flex h-16 items-center justify-between gap-4">
        <a href="#inicio" onClick={(evento) => aberto && irPara(evento, 'inicio')}>
          <Marca />
        </a>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex gap-7 text-sm">
            {menu.map((item) => (
              <li key={item.id}>
                <a className="text-suave transition-colors hover:text-texto" href={`#${item.id}`}>
                  {item.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex gap-2">
          <BotaoTema />
          <button
            type="button"
            className="botao-icone md:hidden"
            onClick={aberto ? fechar : abrir}
            aria-expanded={aberto}
            aria-controls="menu-celular"
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          >
            <Icone nome={aberto ? 'fechar' : 'menu'} />
          </button>
        </div>
      </div>

      {aberto && (
        <nav id="menu-celular" aria-label="Menu" className="menu-celular md:hidden">
          <ul className="faixa flex flex-col gap-2 py-4">
            {menu.map((item) => (
              <li key={item.id}>
                <a
                  className="flex items-center justify-between rounded-2xl border border-linha bg-cartao px-5 py-4 font-titulo text-lg"
                  href={`#${item.id}`}
                  onClick={(evento) => irPara(evento, item.id)}
                >
                  {item.rotulo}
                  <Icone nome="seta" className="size-5 text-destaque" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
