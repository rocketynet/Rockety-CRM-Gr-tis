import { useMemo, useState } from 'react'
import { STAGES } from '../lib/store'
import {
  formatarMoeda,
  formatarData,
  statusFollowUp,
  linkWhatsApp,
  iniciais,
  coresAvatar,
} from '../lib/utils'
import { Icon } from './Icons'

const rotuloEtapa = (id) => (STAGES.find((s) => s.id === id) || {}).label || id

export default function ClientList({ clientes, busca, onVer, onEditar, onExcluir }) {
  const [filtroEtapa, setFiltroEtapa] = useState('todas')

  const filtrados = useMemo(() => {
    const termo = (busca || '').trim().toLowerCase()
    return clientes
      .filter((c) => filtroEtapa === 'todas' || c.etapa === filtroEtapa)
      .filter(
        (c) =>
          !termo ||
          [c.nome, c.empresa, c.email, c.telefone, c.origem, ...(c.tags || [])]
            .filter(Boolean)
            .some((campo) => campo.toLowerCase().includes(termo))
      )
      .sort((a, b) => a.nome.localeCompare(b.nome))
  }, [clientes, busca, filtroEtapa])

  return (
    <div className="lista-clientes">
      <div className="lista-ferramentas">
        <span className="lista-contador">
          {filtrados.length} de {clientes.length} cliente(s)
        </span>
        <span className="espacador" />
        <label className="lista-filtro">
          Etapa
          <select
            className="campo-select"
            value={filtroEtapa}
            onChange={(e) => setFiltroEtapa(e.target.value)}
          >
            <option value="todas">Todas as etapas</option>
            {STAGES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {filtrados.length === 0 ? (
        <div className="estado-vazio-grande">
          <span className="estado-vazio-icone">
            <Icon nome="busca" size={26} />
          </span>
          <h2>
            {clientes.length === 0
              ? 'Nenhum cliente cadastrado ainda'
              : 'Nenhum cliente encontrado'}
          </h2>
          <p>
            {clientes.length === 0
              ? 'Use o botão "+ Novo cliente" no topo para cadastrar o primeiro.'
              : 'Tente outra palavra na busca global ou limpe o filtro de etapa.'}
          </p>
        </div>
      ) : (
        <div className="tabela-wrap">
          <table className="tabela">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Contato</th>
                <th>Valor estimado</th>
                <th>Origem</th>
                <th>Etapa</th>
                <th>Próximo follow-up</th>
                <th aria-label="Ações"></th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map((c) => {
                const status = statusFollowUp(c)
                const zap = linkWhatsApp(c.telefone)
                return (
                  <tr
                    key={c.id}
                    className={`linha-clicavel ${status === 'vencido' ? 'linha-vencida' : ''}`}
                    onClick={() => onVer(c)}
                    title="Clique para ver detalhes"
                  >
                    <td>
                      <span className="celula-cliente">
                        <span className="avatar" style={coresAvatar(c.nome)} aria-hidden="true">
                          {iniciais(c.nome)}
                        </span>
                        <span className="celula-cliente-texto">
                          <strong>{c.nome}</strong>
                          {c.empresa && <small>{c.empresa}</small>}
                          {c.tags && c.tags.length > 0 && (
                            <span className="celula-tags">
                              {c.tags.slice(0, 2).map((tag) => (
                                <span key={tag} className="tag tag-mini">
                                  {tag}
                                </span>
                              ))}
                            </span>
                          )}
                        </span>
                      </span>
                    </td>
                    <td>
                      <div className="contato-linhas">
                        {c.telefone && (
                          <span>
                            {c.telefone}
                            {zap && (
                              <a
                                className="link-zap"
                                href={zap}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                              >
                                WhatsApp
                              </a>
                            )}
                          </span>
                        )}
                        {c.email && <span>{c.email}</span>}
                        {!c.telefone && !c.email && '—'}
                      </div>
                    </td>
                    <td>{Number(c.valor) > 0 ? formatarMoeda(c.valor) : '—'}</td>
                    <td>{c.origem || '—'}</td>
                    <td>
                      <span className="selo selo-etapa">{rotuloEtapa(c.etapa)}</span>
                    </td>
                    <td>
                      {c.followUp ? (
                        <span className={status === 'vencido' ? 'texto-vencido' : ''}>
                          {formatarData(c.followUp)}
                          {status === 'vencido' && ' · vencido'}
                          {status === 'hoje' && ' · hoje'}
                        </span>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td className="celula-acoes" onClick={(e) => e.stopPropagation()}>
                      <button className="botao-mini" onClick={() => onVer(c)}>
                        Ver
                      </button>
                      <button className="botao-mini" onClick={() => onEditar(c)}>
                        Editar
                      </button>
                      <button
                        className="botao-mini botao-mini-perigo"
                        onClick={() => onExcluir(c)}
                      >
                        Excluir
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
