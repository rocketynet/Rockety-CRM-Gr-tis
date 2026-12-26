import { useEffect, useRef, useState } from 'react'
import {
  carregarClientes,
  salvarClientes,
  carregarConfig,
  salvarConfig,
  normalizarCliente,
  novoId,
  STAGES,
} from './lib/store'
import { statusFollowUp } from './lib/utils'
import Dashboard from './components/Dashboard'
import Kanban from './components/Kanban'
import ClientList from './components/ClientList'
import ClientForm from './components/ClientForm'
import ClientDetail from './components/ClientDetail'
import Settings from './components/Settings'
import { Icon } from './components/Icons'

const NAV = [
  { id: 'painel', label: 'Dashboard', icon: 'painel' },
  { id: 'funil', label: 'Funil de vendas', icon: 'funil' },
  { id: 'clientes', label: 'Clientes', icon: 'clientes' },
  { id: 'config', label: 'Configurações', icon: 'config' },
]

const TITULOS = {
  painel: ['Dashboard', 'Visão geral do funil, dos follow-ups e dos clientes'],
  funil: ['Funil de vendas', 'Arraste os cartões para mover o cliente de etapa'],
  clientes: ['Clientes', 'Todos os contatos em um só lugar'],
  config: ['Configurações', 'Sua empresa, seus dados e sobre o projeto'],
}

export default function App() {
  const [clientes, setClientes] = useState(carregarClientes)
  const [config, setConfig] = useState(carregarConfig)
  const [view, setView] = useState('painel')
  const [modal, setModal] = useState(null) // { tipo: 'novo'|'editar', cliente?, etapa? }
  const [detalheId, setDetalheId] = useState(null)
  const [busca, setBusca] = useState('')
  const inputImportar = useRef(null)

  useEffect(() => {
    salvarClientes(clientes)
  }, [clientes])

  useEffect(() => {
    salvarConfig(config)
  }, [config])

  const clienteDetalhe = detalheId
    ? clientes.find((c) => c.id === detalheId) || null
    : null

  const atrasados = clientes.filter((c) => statusFollowUp(c) === 'vencido').length

  // ---------- Clientes ----------

  const salvarCliente = (dados) => {
    if (dados.id) {
      setClientes((lista) =>
        lista.map((c) => (c.id === dados.id ? normalizarCliente({ ...c, ...dados }) : c))
      )
    } else {
      setClientes((lista) => [
        ...lista,
        normalizarCliente({
          ...dados,
          id: novoId(),
          criadoEm: new Date().toISOString(),
          interacoes: [],
        }),
      ])
    }
    setModal(null)
  }

  const excluirCliente = (cliente) => {
    if (window.confirm(`Excluir ${cliente.nome}? Essa ação não pode ser desfeita.`)) {
      setClientes((lista) => lista.filter((c) => c.id !== cliente.id))
      setModal(null)
      if (detalheId === cliente.id) setDetalheId(null)
    }
  }

  const moverCliente = (id, etapa) => {
    setClientes((lista) => lista.map((c) => (c.id === id ? { ...c, etapa } : c)))
  }

  // ---------- Interações ----------

  const adicionarInteracao = (clienteId, interacao) => {
    setClientes((lista) =>
      lista.map((c) =>
        c.id === clienteId
          ? { ...c, interacoes: [...(c.interacoes || []), { ...interacao, id: novoId() }] }
          : c
      )
    )
  }

  const removerInteracao = (clienteId, interacaoId) => {
    setClientes((lista) =>
      lista.map((c) =>
        c.id === clienteId
          ? { ...c, interacoes: (c.interacoes || []).filter((i) => i.id !== interacaoId) }
          : c
      )
    )
  }

  // ---------- Dados (backup) ----------

  const exportar = () => {
    const blob = new Blob([JSON.stringify(clientes, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `rockety-crm-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const importar = (arquivo) => {
    if (!arquivo) return
    const leitor = new FileReader()
    leitor.onload = () => {
      try {
        const dados = JSON.parse(leitor.result)
        if (!Array.isArray(dados)) throw new Error('formato inválido')
        const validos = dados
          .filter((c) => c && typeof c.nome === 'string' && c.nome.trim())
          .map((c) =>
            normalizarCliente({
              id: typeof c.id === 'string' ? c.id : novoId(),
              nome: c.nome,
              empresa: c.empresa || '',
              telefone: c.telefone || '',
              email: c.email || '',
              valor: Number(c.valor) || 0,
              origem: c.origem || 'Outro',
              observacoes: c.observacoes || '',
              followUp: c.followUp || '',
              etapa: STAGES.some((s) => s.id === c.etapa) ? c.etapa : 'novo',
              criadoEm: c.criadoEm || new Date().toISOString(),
              tags: Array.isArray(c.tags) ? c.tags : [],
              interacoes: Array.isArray(c.interacoes) ? c.interacoes : [],
            })
          )
        if (
          window.confirm(
            `Importar ${validos.length} cliente(s)? Isso SUBSTITUI todos os dados atuais.`
          )
        ) {
          setClientes(validos)
          setDetalheId(null)
        }
      } catch {
        window.alert('Arquivo inválido. Selecione um JSON exportado pelo Rockety CRM.')
      }
    }
    leitor.readAsText(arquivo)
  }

  const limparTudo = () => {
    if (
      window.confirm(
        'Apagar TODOS os clientes (incluindo os de exemplo)? Essa ação não pode ser desfeita. Dica: exporte um backup antes, se quiser guardar os dados.'
      )
    ) {
      setClientes([])
      setDetalheId(null)
    }
  }

  // ---------- Busca global ----------

  const aoBuscar = (valor) => {
    setBusca(valor)
    if (valor.trim() && view !== 'clientes') setView('clientes')
  }

  const [titulo, subtitulo] = TITULOS[view]

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-marca">
          <span className="marca-simbolo">R</span>
          <div className="sidebar-marca-texto">
            <strong>
              Rockety <span className="marca-destaque">CRM</span>
            </strong>
            <small>Grátis · no navegador</small>
          </div>
        </div>

        <div className="sidebar-empresa" title={config.empresa || 'Defina o nome em Configurações'}>
          <Icon nome="empresa" size={16} />
          <span>{config.empresa || 'Minha empresa'}</span>
        </div>

        <nav className="sidebar-nav" aria-label="Navegação principal">
          {NAV.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${view === item.id ? 'nav-item-ativo' : ''}`}
              onClick={() => setView(item.id)}
            >
              <Icon nome={item.icon} size={19} />
              <span>{item.label}</span>
              {item.id === 'clientes' && clientes.length > 0 && (
                <span className="nav-badge">{clientes.length}</span>
              )}
              {item.id === 'painel' && atrasados > 0 && (
                <span className="nav-badge nav-badge-alerta">{atrasados}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-rodape">
          <p>
            Um projeto aberto da <strong>Rockety</strong>
          </p>
          <a href="https://rockety.dev.br" target="_blank" rel="noreferrer">
            rockety.dev.br
          </a>
        </div>
      </aside>

      <div className="principal">
        <header className="topbar">
          <div className="topbar-titulo">
            <h1>{titulo}</h1>
            <p>{subtitulo}</p>
          </div>
          <div className="topbar-acoes">
            <label className="busca-global">
              <Icon nome="busca" size={16} />
              <input
                type="search"
                placeholder="Buscar cliente, empresa, etiqueta…"
                value={busca}
                onChange={(e) => aoBuscar(e.target.value)}
                aria-label="Buscar clientes"
              />
              {busca && (
                <button
                  className="busca-limpar"
                  onClick={() => setBusca('')}
                  aria-label="Limpar busca"
                >
                  <Icon nome="fechar" size={13} />
                </button>
              )}
            </label>
            <button
              className="botao-primario"
              onClick={() => setModal({ tipo: 'novo', etapa: 'novo' })}
            >
              <Icon nome="mais" size={16} /> Novo cliente
            </button>
          </div>
        </header>

        <main className="conteudo">
          {view === 'painel' && (
            <Dashboard
              clientes={clientes}
              onVer={(c) => setDetalheId(c.id)}
              onNovo={(etapa) => setModal({ tipo: 'novo', etapa })}
              onIrPara={setView}
            />
          )}
          {view === 'funil' && (
            <Kanban
              clientes={clientes}
              onMover={moverCliente}
              onVer={(c) => setDetalheId(c.id)}
              onNovo={(etapa) => setModal({ tipo: 'novo', etapa })}
            />
          )}
          {view === 'clientes' && (
            <ClientList
              clientes={clientes}
              busca={busca}
              onVer={(c) => setDetalheId(c.id)}
              onEditar={(c) => setModal({ tipo: 'editar', cliente: c })}
              onExcluir={excluirCliente}
            />
          )}
          {view === 'config' && (
            <Settings
              config={config}
              onSalvarConfig={setConfig}
              totalClientes={clientes.length}
              onExportar={exportar}
              onImportarClick={() => inputImportar.current && inputImportar.current.click()}
              onLimpar={limparTudo}
            />
          )}
        </main>

        <footer className="rodape">
          <p>
            Seus dados ficam salvos apenas neste navegador (localStorage). Faça backup em
            Configurações → Exportar.
          </p>
        </footer>
      </div>

      <input
        ref={inputImportar}
        type="file"
        accept="application/json,.json"
        hidden
        onChange={(e) => {
          importar(e.target.files[0])
          e.target.value = ''
        }}
      />

      {modal && (
        <ClientForm
          cliente={modal.tipo === 'editar' ? modal.cliente : null}
          etapaInicial={modal.etapa}
          onSalvar={salvarCliente}
          onExcluir={excluirCliente}
          onFechar={() => setModal(null)}
        />
      )}

      {clienteDetalhe && (
        <ClientDetail
          cliente={clienteDetalhe}
          onFechar={() => setDetalheId(null)}
          onEditar={(c) => setModal({ tipo: 'editar', cliente: c })}
          onExcluir={excluirCliente}
          onMoverEtapa={moverCliente}
          onAdicionarInteracao={adicionarInteracao}
          onRemoverInteracao={removerInteracao}
        />
      )}
    </div>
  )
}
