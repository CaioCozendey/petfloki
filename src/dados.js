// ===== Edite aqui os dados da loja =====
export const loja = {
  nome: 'Pet Floki',
  telefone: '(22) 99742-8200',
  whatsapp: '5522997428200', // confirme se este número atende no WhatsApp
  endereco: 'R. Ten-Cel. Cardoso, 588, Loja 2, Centro',
  cidade: 'Campos dos Goytacazes, RJ',
  cep: '28035-044',
}
export const zap = (msg = 'Olá, Pet Floki! Vim pelo site.') => `https://wa.me/${loja.whatsapp}?text=${encodeURIComponent(msg)}`
const consulta = encodeURIComponent(`Pet Floki, ${loja.endereco}, ${loja.cidade}`)
export const mapaEmbed = `https://www.google.com/maps?q=${consulta}&output=embed`
export const mapaLink = `https://www.google.com/maps/search/?api=1&query=${consulta}`

// Serviços: confirme com o dono da loja e acrescente os que faltarem.
export const servicos = [
  { nome: 'Banho e tosa', texto: 'Higiene e cuidado com o pelo do seu pet, com todo carinho.' },
  { nome: 'Pet shop', texto: 'Produtos e acessórios para o dia a dia do seu melhor amigo.' },
]
