export const contato = {
  // Somente números, com país e DDD. Exemplo de formato: 55 + DDD + número.
  whatsapp: '',
  // Nome de usuário, sem o @.
  instagram: '',
  // Registro profissional, como deve aparecer no site.
  cref: '',
  mensagem: 'Olá! Tenho interesse na consultoria online.',
}

// A agenda só abre quando há um número para receber o pedido e o registro no CREF.
export const agendaAberta = Boolean(contato.whatsapp && contato.cref)

export const linkWhatsapp = `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(contato.mensagem)}`

export const linkInstagram = contato.instagram
  ? `https://www.instagram.com/${contato.instagram}/`
  : ''
