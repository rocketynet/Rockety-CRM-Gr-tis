import { useEffect, useState } from 'react'
import { STAGES, ORIGENS } from '../lib/store'

const vazio = {
  nome: '',
  empresa: '',
  telefone: '',
  email: '',
  valor: '',
  origem: 'Indicação',
  observacoes: '',
  followUp: '',
  etapa: 'novo',
  tagsTexto: '',
}

export default function ClientForm({ cliente, etapaInicial, onSalvar, onExcluir, onFechar }) {
  const editando = Boolean(cliente)
  const [form, setForm] = useState(vazio)

  useEffect(() => {
    if (cliente) {
      setForm({
        ...vazio,
        ...cliente,
        valor: cliente.valor ?? '',
        tagsTexto: (cliente.tags || []).join(', '),
      })
    } else {
      setForm({ ...vazio, etapa: etapaInicial || 'novo' })
    }
  }, [cliente, etapaInicial])

  const campo = (nome) => ({
    value: form[nome],
    onChange: (e) => setForm((f) => ({ ...f, [nome]: e.target.value })),
  })

  const enviar = (e) => {
    e.preventDefault()
    if (!form.nome.trim()) return
    const { tagsTexto, ...resto } = form
    onSalvar({
      ...resto,
      nome: form.nome.trim(),
      valor: form.valor === '' ? 0 : Number(form.valor),
      tags: tagsTexto
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 8),
    })
  }

  return (
    <div className="modal-fundo" onClick={onFechar}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={editando ? 'Editar cliente' : 'Novo cliente'}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="modal-topo">
          <h2>{editando ? 'Editar cliente' : 'Novo cliente'}</h2>
          <button className="modal-fechar" onClick={onFechar} aria-label="Fechar">
            ×
          </button>
        </header>

        <form onSubmit={enviar} className="formulario">
          <label className="campo campo-largo">
            <span>Nome *</span>
            <input {...campo('nome')} placeholder="Nome do contato" required autoFocus />
          </label>

          <label className="campo campo-largo">
            <span>Empresa</span>
            <input {...campo('empresa')} placeholder="Empresa do cliente" />
          </label>

          <label className="campo">
            <span>Telefone / WhatsApp</span>
            <input {...campo('telefone')} placeholder="(00) 90000-0000" inputMode="tel" />
          </label>

          <label className="campo">
            <span>E-mail</span>
            <input {...campo('email')} type="email" placeholder="nome@empresa.com.br" />
          </label>

          <label className="campo">
            <span>Valor estimado (R$)</span>
            <input
              {...campo('valor')}
              type="number"
              min="0"
              step="0.01"
              placeholder="0,00"
              inputMode="decimal"
            />
          </label>

          <label className="campo">
            <span>Origem</span>
            <select {...campo('origem')}>
              {ORIGENS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </label>

          <label className="campo">
            <span>Etapa do funil</span>
            <select {...campo('etapa')}>
              {STAGES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>

          <label className="campo">
            <span>Próximo follow-up</span>
            <input {...campo('followUp')} type="date" />
          </label>

          <label className="campo campo-largo">
            <span>Etiquetas (separadas por vírgula)</span>
            <input
              {...campo('tagsTexto')}
              placeholder="Ex.: Site novo, Urgente, Retorno"
            />
          </label>

          <label className="campo campo-largo">
            <span>Observações</span>
            <textarea
              {...campo('observacoes')}
              rows="3"
              placeholder="O que foi conversado, o que o cliente precisa, próximos passos…"
            />
          </label>

          <div className="formulario-acoes">
            {editando && (
              <button
                type="button"
                className="botao-perigo"
                onClick={() => onExcluir(cliente)}
              >
                Excluir cliente
              </button>
            )}
            <span className="espacador" />
            <button type="button" className="botao-secundario" onClick={onFechar}>
              Cancelar
            </button>
            <button type="submit" className="botao-primario">
              {editando ? 'Salvar alterações' : 'Adicionar cliente'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
