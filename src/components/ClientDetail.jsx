import { useEffect, useState } from 'react'
import { STAGES, TIPOS_INTERACAO } from '../lib/store'
import {
  formatarMoeda,
  formatarData,
  formatarDataExtensa,
  statusFollowUp,
  rotuloFollowUp,
  linkWhatsApp,
  iniciais,
  coresAvatar,
  hojeISO,
} from '../lib/utils'
import { Icon, ICONE_INTERACAO } from './Icons'

const rotuloTipo = (id) =>
  (TIPOS_INTERACAO.find((t) => t.id === id) || { label: 'Nota' }).label

export default function ClientDetail({
  cliente,
  onFechar,
  onEditar,
  onExcluir,
  onMoverEtapa,
  onAdicionarInteracao,
  onRemoverInteracao,
}) {
  const [tipo, setTipo] = useState('nota')
  const [texto, setTexto] = useState('')
  const [data, setData] = useState(hojeISO())

  useEffect(() => {
    const aoTeclar = (e) => {
      if (e.key === 'Escape') onFechar()
    }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [onFechar])

  if (!cliente) return null

  const status = statusFollowUp(cliente)
  const zap = linkWhatsApp(cliente.telefone)
  const interacoes = [...(cliente.interacoes || [])].sort((a, b) =>
    String(b.data || '').localeCompare(String(a.data || ''))
  )

  const adicionar = (e) => {
    e.preventDefault()
    if (!texto.trim()) return
    onAdicionarInteracao(cliente.id, { tipo, texto: texto.trim(), data: data || hojeISO() })
    setTexto('')
    setTipo('nota')
    setData(hojeISO())
  }

  return (
    <>
      <div className="drawer-fundo" onClick={onFechar} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label={`Detalhes de ${cliente.nome}`}>
        <header className="drawer-topo">
          <div className="drawer-identidade">
            <span
              className="avatar avatar-grande"
              style={coresAvatar(cliente.nome)}
              aria-hidden="true"
            >
              {iniciais(cliente.nome)}
            </span>
            <div>
              <h2>{cliente.nome}</h2>
              <p>{cliente.empresa || 'Sem empresa cadastrada'}</p>
            </div>
          </div>
          <button className="botao-icone" onClick={onFechar} aria-label="Fechar detalhes">
            <Icon nome="fechar" size={18} />
          </button>
        </header>

        <div className="drawer-acoes">
          <button className="botao-secundario" onClick={() => onEditar(cliente)}>
            <Icon nome="editar" size={15} /> Editar dados
          </button>
          {zap && (
            <a className="botao-secundario botao-zap" href={zap} target="_blank" rel="noreferrer">
              <Icon nome="mensagem" size={15} /> WhatsApp
            </a>
          )}
          <button
            className="botao-secundario botao-acao-perigo"
            onClick={() => onExcluir(cliente)}
          >
            <Icon nome="lixeira" size={15} /> Excluir
          </button>
        </div>

        <section className="drawer-secao">
          <div className="drawer-grade">
            <div className="drawer-campo">
              <span>Etapa do funil</span>
              <select
                className="campo-select drawer-select"
                value={cliente.etapa}
                onChange={(e) => onMoverEtapa(cliente.id, e.target.value)}
                aria-label="Etapa do funil"
              >
                {STAGES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="drawer-campo">
              <span>Valor estimado</span>
              <strong className="drawer-valor">
                {Number(cliente.valor) > 0 ? formatarMoeda(cliente.valor) : '—'}
              </strong>
            </div>
            <div className="drawer-campo">
              <span>
                <Icon nome="telefone" size={13} /> Telefone
              </span>
              <p>{cliente.telefone || '—'}</p>
            </div>
            <div className="drawer-campo">
              <span>
                <Icon nome="email" size={13} /> E-mail
              </span>
              <p>{cliente.email || '—'}</p>
            </div>
            <div className="drawer-campo">
              <span>Origem</span>
              <p>{cliente.origem || '—'}</p>
            </div>
            <div className="drawer-campo">
              <span>
                <Icon nome="calendario" size={13} /> Cliente desde
              </span>
              <p>{formatarDataExtensa(cliente.criadoEm)}</p>
            </div>
          </div>

          <div
            className={`drawer-followup ${
              status === 'vencido'
                ? 'followup-vencido'
                : status === 'hoje'
                  ? 'followup-hoje'
                  : ''
            }`}
          >
            <Icon nome={status === 'vencido' ? 'alerta' : 'relogio'} size={16} />
            <span>
              {cliente.followUp
                ? `${rotuloFollowUp(cliente)} · ${formatarData(cliente.followUp)}`
                : 'Nenhum follow-up agendado. Edite o cliente para definir a próxima data de retorno.'}
            </span>
          </div>

          {cliente.tags && cliente.tags.length > 0 && (
            <div className="drawer-tags">
              {cliente.tags.map((tag) => (
                <span key={tag} className="tag">
                  <Icon nome="etiqueta" size={11} /> {tag}
                </span>
              ))}
            </div>
          )}

          {cliente.observacoes && (
            <div className="drawer-obs">
              <span>Observações</span>
              <p>{cliente.observacoes}</p>
            </div>
          )}
        </section>

        <section className="drawer-secao">
          <h3 className="drawer-secao-titulo">
            <Icon nome="historico" size={17} /> Histórico de interações
          </h3>

          <form className="interacao-form" onSubmit={adicionar}>
            <div className="interacao-form-linha">
              <select
                className="campo-select"
                value={tipo}
                onChange={(e) => setTipo(e.target.value)}
                aria-label="Tipo de interação"
              >
                {TIPOS_INTERACAO.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
              <input
                className="campo-input"
                type="date"
                value={data}
                onChange={(e) => setData(e.target.value)}
                aria-label="Data da interação"
              />
            </div>
            <textarea
              className="campo-input"
              rows="2"
              placeholder="O que aconteceu? Ex.: liguei, cliente pediu para retornar na segunda…"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
            />
            <button type="submit" className="botao-primario" disabled={!texto.trim()}>
              <Icon nome="mais" size={15} /> Registrar interação
            </button>
          </form>

          {interacoes.length === 0 ? (
            <div className="estado-vazio">
              <Icon nome="historico" size={22} />
              <p>
                Nenhuma interação registrada ainda. Registre a primeira ligação, conversa ou
                reunião aqui em cima.
              </p>
            </div>
          ) : (
            <ol className="linha-tempo">
              {interacoes.map((interacao) => (
                <li key={interacao.id} className="linha-tempo-item">
                  <span className="linha-tempo-icone">
                    <Icon nome={ICONE_INTERACAO[interacao.tipo] || 'editar'} size={14} />
                  </span>
                  <div className="linha-tempo-conteudo">
                    <header>
                      <strong>{rotuloTipo(interacao.tipo)}</strong>
                      <time>{formatarData(interacao.data)}</time>
                      <button
                        className="botao-icone botao-icone-mini"
                        onClick={() => onRemoverInteracao(cliente.id, interacao.id)}
                        aria-label="Remover interação"
                        title="Remover interação"
                      >
                        <Icon nome="lixeira" size={13} />
                      </button>
                    </header>
                    <p>{interacao.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </section>
      </aside>
    </>
  )
}
