# Consultoria Treino Online

Portfólio e agendamento de consultoria online em Educação Física.

O site apresenta o profissional, explica como funciona a consultoria e reúne, em um só lugar, o caminho para marcar a conversa inicial. Foi pensado primeiro para o celular e se adapta a tablets e computadores.

## O que o site faz

- Apresenta a consultoria, a formação e os serviços.
- Explica as etapas do atendimento.
- Leva o pedido de agendamento para o WhatsApp, sem banco de dados.
- Oferece modo claro e modo escuro.

Enquanto o número de atendimento e o registro no CREF não forem informados, o agendamento aparece como "em breve".

## Como executar

Com Docker, a versão final fica em `http://localhost:8095`:

```bash
docker compose up --build web
```

Para desenvolvimento, com recarga automática em `http://localhost:5173`:

```bash
docker compose --profile dev up --build dev
```

Sem Docker, com a versão do Node indicada em `.nvmrc`:

```bash
npm ci
npm run dev
```

## Onde editar o conteúdo

| Arquivo | O que contém |
|---|---|
| `src/data/conteudo.js` | Textos do site |
| `src/data/contato.js` | WhatsApp, Instagram e CREF |
| `src/styles/cores.css` | Cores dos modos claro e escuro |

## Estrutura

```
src/
  sections/     partes da página
  components/   peças reutilizadas
  hooks/        comportamentos reutilizados
  data/         conteúdo e contatos
  styles/       cores, fontes e animações
public/         ícones e arquivos servidos como estão
docker/         configuração do servidor
docs/           ideias e documentos guardados
.github/        verificação automática
```

## Tecnologias

React, Vite e Tailwind CSS, com Docker e Nginx.

## Licença

Código sob a licença [MIT](LICENSE). A marca, os textos sobre o profissional e as fotos não fazem parte da licença.
