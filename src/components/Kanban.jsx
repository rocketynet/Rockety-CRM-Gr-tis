import { useState } from 'react'
import { STAGES } from '../lib/store'
import { formatarMoeda } from '../lib/utils'
import ClientCard from './ClientCard'
import { Icon } from './Icons'

export default function Kanban({ clientes, onMover, onVer, onNovo }) {
  const [colunaAlvo, setColunaAlvo] = useState(null)

  return (
    <div className="kanban">
      {STAGES.map((etapa) => {
        const daEtapa = clientes.filter((c) => c.etapa === etapa.id)
        const valorEtapa = daEtapa.reduce((s, c) => s + (Number(c.valor) || 0), 0)
        return (
          <section
            key={etapa.id}
            className={`coluna ${colunaAlvo === etapa.id ? 'coluna-alvo' : ''}`}
            onDragOver={(e) => {
              e.preventDefault()
              e.dataTransfer.dropEffect = 'move'
              setColunaAlvo(etapa.id)
            }}
            onDragLeave={() => setColunaAlvo((atual) => (atual === etapa.id ? null : atual))}
            onDrop={(e) => {
              e.preventDefault()
              const id = e.dataTransfer.getData('text/plain')
              setColunaAlvo(null)
              if (id) onMover(id, etapa.id)
            }}
          >
            <header className="coluna-topo">
              <h3>
                <span className={`coluna-ponto ponto-${etapa.id}`} />
                {etapa.label}
                <span className="coluna-contagem">{daEtapa.length}</span>
              </h3>
              <span className="coluna-valor">{formatarMoeda(valorEtapa)}</span>
            </header>

            <div className="coluna-corpo">
              {daEtapa.map((cliente) => (
                <ClientCard key={cliente.id} cliente={cliente} onVer={onVer} />
              ))}
              {daEtapa.length === 0 && (
                <p className="coluna-vazia">Arraste um cliente para cá</p>
              )}
            </div>

            <button className="coluna-novo" onClick={() => onNovo(etapa.id)}>
              <Icon nome="mais" size={13} /> Novo cliente
            </button>
          </section>
        )
      })}
    </div>
  )
}
