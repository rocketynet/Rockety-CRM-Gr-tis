// Utilitários de formatação e datas

export const formatarMoeda = (valor) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(Number(valor) || 0)

export function hojeISO() {
  return new Date().toISOString().slice(0, 10)
}

// 'vencido' | 'hoje' | 'futuro' | null (sem data ou já fechado)
export function statusFollowUp(cliente) {
  if (!cliente.followUp || cliente.etapa === 'fechado') return null
  const hoje = hojeISO()
  if (cliente.followUp < hoje) return 'vencido'
  if (cliente.followUp === hoje) return 'hoje'
  return 'futuro'
}

export function formatarData(iso) {
  if (!iso) return '—'
  const [ano, mes, dia] = iso.split('-')
  return `${dia}/${mes}/${ano}`
}

export function formatarDataExtensa(iso) {
  if (!iso) return '—'
  const d = new Date(iso.slice(0, 10) + 'T12:00:00')
  if (Number.isNaN(d.getTime())) return '—'
  return d.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function rotuloFollowUp(cliente) {
  const status = statusFollowUp(cliente)
  if (!cliente.followUp) return null
  if (status === 'vencido') {
    const dias = Math.round(
      (new Date(hojeISO()) - new Date(cliente.followUp)) / 86400000
    )
    return `Follow-up vencido há ${dias} ${dias === 1 ? 'dia' : 'dias'}`
  }
  if (status === 'hoje') return 'Follow-up hoje'
  return `Follow-up em ${formatarData(cliente.followUp)}`
}

export function linkWhatsApp(telefone) {
  const digitos = String(telefone || '').replace(/\D/g, '')
  if (!digitos) return null
  const comDDI = digitos.startsWith('55') ? digitos : '55' + digitos
  return `https://wa.me/${comDDI}`
}

// ---------- Avatares ----------

const PALETA_AVATAR = [
  ['#FF7A1A', '#2A1602'],
  ['#F59E0B', '#291A02'],
  ['#FB923C', '#2B1402'],
  ['#FACC15', '#26200A'],
  ['#E7E5E4', '#1C1917'],
  ['#A8A29E', '#1C1917'],
  ['#F97316', '#2A1002'],
  ['#FDBA74', '#2E1A05'],
]

export function iniciais(nome) {
  const limpo = String(nome || '?')
    .replace(/\(exemplo\)/gi, '')
    .trim()
  const partes = limpo.split(/\s+/).filter(Boolean)
  if (partes.length === 0) return '?'
  const primeira = partes[0][0] || '?'
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : ''
  return (primeira + ultima).toUpperCase()
}

export function coresAvatar(nome) {
  const texto = String(nome || '?')
  let hash = 0
  for (let i = 0; i < texto.length; i++) {
    hash = (hash * 31 + texto.charCodeAt(i)) >>> 0
  }
  const [fundo, cor] = PALETA_AVATAR[hash % PALETA_AVATAR.length]
  return { background: fundo, color: cor }
}

// ---------- Meses (gráfico de novos clientes) ----------

// Retorna os últimos n meses (incluindo o atual), do mais antigo ao atual:
// [{ chave: '2026-08', rotulo: 'ago', rotuloCompleto: 'agosto de 2026' }]
export function ultimosMeses(n = 6) {
  const meses = []
  const agora = new Date()
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(agora.getFullYear(), agora.getMonth() - i, 1)
    const chave = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    meses.push({
      chave,
      rotulo: d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', ''),
      rotuloCompleto: d.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }),
    })
  }
  return meses
}
