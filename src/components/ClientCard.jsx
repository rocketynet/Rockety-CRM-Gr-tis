import {
  formatarMoeda,
  statusFollowUp,
  rotuloFollowUp,
  linkWhatsApp,
  iniciais,
  coresAvatar,
} from '../lib/utils'
import { Icon } from './Icons'

export default function ClientCard({ cliente, onVer }) {
  const status = statusFollowUp(cliente)
  const zap = linkWhatsApp(cliente.telefone)

  return (
    <article
      className={`cartao ${status === 'vencido' ? 'cartao-vencido' : ''}`}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', cliente.id)
        e.dataTransfer.effectAllowed = 'move'
      }}
      onClick={() => onVer(cliente)}
      title="Clique para ver detalhes · arraste para mudar de etapa"
    >
      <header className="cartao-topo">
        <span className="avatar" style={coresAvatar(cliente.nome)} aria-hidden="true">
          {iniciais(cliente.nome)}
        </span>
        <div className="cartao-identidade">
          <strong>{cliente.nome}</strong>
          {cliente.empresa && <span>{cliente.empresa}</span>}
        </div>
      </header>

      {Number(cliente.valor) > 0 && (
        <p className="cartao-valor">{formatarMoeda(cliente.valor)}</p>
      )}

      {cliente.tags && cliente.tags.length > 0 && (
        <div className="cartao-tags">
          {cliente.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="tag tag-mini">
              {tag}
            </span>
          ))}
          {cliente.tags.length > 3 && (
            <span className="tag tag-mini">+{cliente.tags.length - 3}</span>
          )}
        </div>
      )}

      <footer className="cartao-rodape">
        {cliente.telefone ? (
          <span className="cartao-telefone">
            <Icon nome="telefone" size={12} /> {cliente.telefone}
          </span>
        ) : (
          <span />
        )}
        {zap && (
          <a
            className="cartao-zap"
            href={zap}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`Conversar com ${cliente.nome} no WhatsApp`}
          >
            <Icon nome="mensagem" size={12} /> WhatsApp
          </a>
        )}
      </footer>

      {rotuloFollowUp(cliente) && (
        <p
          className={`cartao-followup ${
            status === 'vencido' ? 'fu-vencido' : status === 'hoje' ? 'fu-hoje' : ''
          }`}
        >
          <Icon nome={status === 'vencido' ? 'alerta' : 'relogio'} size={12} />
          {rotuloFollowUp(cliente)}
        </p>
      )}
    </article>
  )
}
