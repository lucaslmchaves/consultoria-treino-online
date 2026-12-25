// Roda antes da página aparecer, para o tema não piscar na tela.
;(function () {
  var raiz = document.documentElement
  var tema = null
  var viuAbertura = false

  try {
    tema = localStorage.getItem('tema')
    viuAbertura = sessionStorage.getItem('abertura') === 'vista'
  } catch (erro) {
    // Sem acesso ao armazenamento: segue com o padrão do aparelho.
  }

  if (tema !== 'claro' && tema !== 'escuro') {
    tema = window.matchMedia('(prefers-color-scheme: light)').matches ? 'claro' : 'escuro'
  }

  var semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  raiz.dataset.tema = tema
  raiz.dataset.abertura = viuAbertura || semMovimento || location.hash ? 'nao' : 'sim'

  var cor = document.querySelector('meta[name="theme-color"]')
  if (cor) cor.content = tema === 'claro' ? '#f5f3ec' : '#0b1210'
})()
