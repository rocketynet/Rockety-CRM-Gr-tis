// Persistência e dados do Rockety CRM — Grátis
// Tudo fica no localStorage do navegador: sem servidor, sem cadastro.

export const STORAGE_KEY = 'rockety-crm-gratis:v1'
export const CONFIG_KEY = 'rockety-crm-gratis:config'

export const STAGES = [
  { id: 'novo', label: 'Novo lead' },
  { id: 'contato', label: 'Contato' },
  { id: 'proposta', label: 'Proposta' },
  { id: 'negociacao', label: 'Negociação' },
  { id: 'fechado', label: 'Fechado' },
]

export const ORIGENS = [
  'Indicação',
  'Instagram',
  'Google',
  'WhatsApp',
  'Site',
  'Evento',
  'Prospecção ativa',
  'Outro',
]

export const TIPOS_INTERACAO = [
  { id: 'ligacao', label: 'Ligação' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'reuniao', label: 'Reunião' },
  { id: 'proposta', label: 'Proposta enviada' },
  { id: 'nota', label: 'Nota' },
]

// ---------- Datas relativas (para os exemplos terem histórico) ----------

function dataISO(diasAtras = 0, mesesAtras = 0) {
  const d = new Date()
  d.setMonth(d.getMonth() - mesesAtras)
  d.setDate(d.getDate() - diasAtras)
  return d.toISOString().slice(0, 10)
}

function dataHoraISO(diasAtras = 0, mesesAtras = 0) {
  const d = new Date()
  d.setMonth(d.getMonth() - mesesAtras)
  d.setDate(d.getDate() - diasAtras)
  return d.toISOString()
}

// ---------- Normalização (migra registros antigos sem quebrar nada) ----------

export function normalizarCliente(c) {
  return {
    ...c,
    tags: Array.isArray(c.tags) ? c.tags.filter((t) => typeof t === 'string') : [],
    interacoes: Array.isArray(c.interacoes)
      ? c.interacoes.filter((i) => i && typeof i === 'object')
      : [],
  }
}

// ---------- Dados de exemplo ----------

export function dadosDeExemplo() {
  return [
    {
      id: 'ex-1',
      nome: 'Marina Duarte (exemplo)',
      empresa: 'Clínica Sorriso Exemplo',
      telefone: '(11) 99000-1001',
      email: 'marina@clinicasorriso.exemplo',
      valor: 4500,
      origem: 'Instagram',
      observacoes:
        'Quer um site novo com agendamento online. Pediu a proposta com duas opções de pacote para comparar com a sócia.',
      followUp: dataISO(2),
      etapa: 'proposta',
      tags: ['Site novo', 'Urgente'],
      criadoEm: dataHoraISO(9, 2),
      interacoes: [
        {
          id: 'ex-1-i3',
          tipo: 'proposta',
          texto: 'Proposta enviada com os dois pacotes (essencial e completo). Ficou de responder até sexta.',
          data: dataISO(2),
        },
        {
          id: 'ex-1-i2',
          tipo: 'reuniao',
          texto: 'Reunião de 30 min: mostrou o site atual no celular, reclamou da lentidão e da falta de agendamento.',
          data: dataISO(5),
        },
        {
          id: 'ex-1-i1',
          tipo: 'whatsapp',
          texto: 'Chegou pelo Instagram e migramos a conversa para o WhatsApp. Enviou prints do site atual.',
          data: dataISO(9, 2),
        },
      ],
    },
    {
      id: 'ex-2',
      nome: 'Carlos Menezes (exemplo)',
      empresa: 'Menezes Contabilidade (exemplo)',
      telefone: '(31) 99000-1002',
      email: 'carlos@menezescontab.exemplo',
      valor: 2800,
      origem: 'Indicação',
      observacoes: 'Cliente de exemplo — pediu retorno sobre sistema de gestão para o escritório.',
      followUp: dataISO(0),
      etapa: 'contato',
      tags: ['Sistema'],
      criadoEm: dataHoraISO(4, 1),
      interacoes: [
        {
          id: 'ex-2-i1',
          tipo: 'ligacao',
          texto: 'Primeira ligação: usa planilhas para controlar os clientes do escritório e quer centralizar tudo.',
          data: dataISO(4, 1),
        },
      ],
    },
    {
      id: 'ex-3',
      nome: 'Padaria Trigo Real (exemplo)',
      empresa: 'Padaria Trigo Real',
      telefone: '(21) 99000-1003',
      email: 'contato@trigoreal.exemplo',
      valor: 1200,
      origem: 'Google',
      observacoes: 'Cliente de exemplo — interessada em cardápio digital e pedidos pelo WhatsApp.',
      followUp: dataISO(-3),
      etapa: 'novo',
      tags: [],
      criadoEm: dataHoraISO(1),
      interacoes: [],
    },
    {
      id: 'ex-4',
      nome: 'Dra. Paula Freitas (exemplo)',
      empresa: 'Odonto Freitas (exemplo)',
      telefone: '(41) 99000-1004',
      email: 'paula@odontofreitas.exemplo',
      valor: 6000,
      origem: 'WhatsApp',
      observacoes: 'Cliente de exemplo — negociação do pacote completo (site + sistema de agendamento).',
      followUp: dataISO(-1),
      etapa: 'negociacao',
      tags: ['Pacote completo'],
      criadoEm: dataHoraISO(12, 3),
      interacoes: [
        {
          id: 'ex-4-i2',
          tipo: 'proposta',
          texto: 'Proposta do pacote completo enviada. Ela pediu desconto no pagamento à vista.',
          data: dataISO(3),
        },
        {
          id: 'ex-4-i1',
          tipo: 'whatsapp',
          texto: 'Retomou a conversa depois de ver um post nosso. Quer começar em janeiro.',
          data: dataISO(12, 3),
        },
      ],
    },
    {
      id: 'ex-5',
      nome: 'Loja Estilo Urbano (exemplo)',
      empresa: 'Estilo Urbano Modas',
      telefone: '(51) 99000-1005',
      email: 'loja@estilourbano.exemplo',
      valor: 3500,
      origem: 'Site',
      observacoes: 'Cliente de exemplo — contrato fechado, loja virtual entregue e aprovada.',
      followUp: '',
      etapa: 'fechado',
      tags: ['Loja virtual'],
      criadoEm: dataHoraISO(15, 4),
      interacoes: [
        {
          id: 'ex-5-i2',
          tipo: 'nota',
          texto: 'Loja entregue e treinamento feito com a equipe. Pediu orçamento de manutenção mensal.',
          data: dataISO(20),
        },
        {
          id: 'ex-5-i1',
          tipo: 'reuniao',
          texto: 'Reunião de fechamento: contrato assinado e primeira parcela paga.',
          data: dataISO(15, 4),
        },
      ],
    },
    {
      id: 'ex-6',
      nome: 'Academia Corpo Livre (exemplo)',
      empresa: 'Corpo Livre Fitness',
      telefone: '(61) 99000-1006',
      email: 'contato@corpolivre.exemplo',
      valor: 5200,
      origem: 'Instagram',
      observacoes: 'Cliente de exemplo — quer site com área do aluno e controle de planos.',
      followUp: dataISO(-5),
      etapa: 'novo',
      tags: ['Site novo'],
      criadoEm: dataHoraISO(2),
      interacoes: [],
    },
    {
      id: 'ex-7',
      nome: 'Prado & Melo Advocacia (exemplo)',
      empresa: 'Prado & Melo Advogados',
      telefone: '(11) 99000-1007',
      email: 'contato@pradomelo.exemplo',
      valor: 7800,
      origem: 'Google',
      observacoes: 'Cliente de exemplo — escritório quer site institucional e área de artigos.',
      followUp: dataISO(-2),
      etapa: 'contato',
      tags: ['Institucional'],
      criadoEm: dataHoraISO(8, 5),
      interacoes: [
        {
          id: 'ex-7-i1',
          tipo: 'ligacao',
          texto: 'Ligação com o sócio: prioridade é passar credibilidade e captar casos pelo Google.',
          data: dataISO(8, 5),
        },
      ],
    },
    {
      id: 'ex-8',
      nome: 'Restaurante Sabor da Serra (exemplo)',
      empresa: 'Sabor da Serra',
      telefone: '(35) 99000-1008',
      email: 'contato@sabordaserra.exemplo',
      valor: 3100,
      origem: 'Indicação',
      observacoes: 'Cliente de exemplo — proposta de site + cardápio digital aguardando retorno do dono.',
      followUp: dataISO(1),
      etapa: 'proposta',
      tags: ['Cardápio digital'],
      criadoEm: dataHoraISO(6, 1),
      interacoes: [
        {
          id: 'ex-8-i1',
          tipo: 'whatsapp',
          texto: 'Enviou fotos do cardápio impresso e pediu uma versão digital com QR Code nas mesas.',
          data: dataISO(6, 1),
        },
      ],
    },
  ]
}

// ---------- Clientes ----------

export function carregarClientes() {
  try {
    const bruto = localStorage.getItem(STORAGE_KEY)
    if (bruto === null) {
      const exemplos = dadosDeExemplo()
      localStorage.setItem(STORAGE_KEY, JSON.stringify(exemplos))
      return exemplos
    }
    const parsed = JSON.parse(bruto)
    return Array.isArray(parsed) ? parsed.map(normalizarCliente) : []
  } catch {
    return []
  }
}

export function salvarClientes(clientes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clientes))
  } catch {
    // armazenamento cheio/indisponível: ignora silenciosamente
  }
}

// ---------- Configurações ----------

export function carregarConfig() {
  try {
    const bruto = localStorage.getItem(CONFIG_KEY)
    if (bruto) return { empresa: '', ...JSON.parse(bruto) }
  } catch {
    // ignora e usa o padrão
  }
  return { empresa: '' }
}

export function salvarConfig(config) {
  try {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config))
  } catch {
    // ignora silenciosamente
  }
}

export function novoId() {
  return 'c-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8)
}
