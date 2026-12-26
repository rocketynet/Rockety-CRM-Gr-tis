import { STAGES } from '../lib/store'
import {
  formatarMoeda,
  statusFollowUp,
  formatarData,
  formatarDataExtensa,
  iniciais,
  coresAvatar,
  ultimosMeses,
} from '../lib/utils'
import { Icon } from './Icons'

function Avatar({ nome, size = 38 }) {
  return (
    <span
      className="avatar"
      style={{ ...coresAvatar(nome), width: size, height: size, fontSize: size * 0.36 }}
      aria-hidden="true"
    >
      {iniciais(nome)}
    </span>
  )
}

export default function Dashboard({ clientes, onVer, onNovo, onIrPara }) {
  const total = clientes.length
  const emAberto = clientes.filter((c) => c.etapa !== 'fechado')
  const valorAberto = emAberto.reduce((soma, c) => soma + (Number(c.valor) || 0), 0)
  const fechados = clientes.filter((c) => c.etapa === 'fechado')
  const valorFechado = fechados.reduce((soma, c) => soma + (Number(c.valor) || 0), 0)

  const vencidos = emAberto
    .filter((c) => statusFollowUp(c) === 'vencido')
    .sort((a, b) => a.followUp.localeCompare(b.followUp))
  const deHoje = emAberto.filter((c) => statusFollowUp(c) === 'hoje')
  const proximos = emAberto
    .filter((c) => statusFollowUp(c) === 'futuro')
    .sort((a, b) => a.followUp.localeCompare(b.followUp))
    .slice(0, 5)

  // Gráfico do funil: contagem e valor por etapa
  const funil = STAGES.map((etapa) => {
    const daEtapa = clientes.filter((c) => c.etapa === etapa.id)
    return {
      ...etapa,
      qtd: daEtapa.length,
      valor: daEtapa.reduce((s, c) => s + (Number(c.valor) || 0), 0),
    }
  })
  const maiorQtdFunil = Math.max(1, ...funil.map((f) => f.qtd))

  // Gráfico de novos clientes por mês (últimos 6 meses)
  const meses = ultimosMeses(6).map((mes) => ({
    ...mes,
    qtd: clientes.filter(
      (c) => typeof c.criadoEm === 'string' && c.criadoEm.slice(0, 7) === mes.chave
    ).length,
  }))
  const maiorQtdMes = Math.max(1, ...meses.map((m) => m.qtd))

  const recentes = [...clientes]
    .sort((a, b) => String(b.criadoEm || '').localeCompare(String(a.criadoEm || '')))
    .slice(0, 5)

  const indicadores = [
    {
      icone: 'clientes',
      rotulo: 'Total de clientes',
      valor: total,
      detalhe: `${emAberto.length} em aberto no funil`,
      tom: 'neutro',
    },
    {
      icone: 'dinheiro',
      rotulo: 'Valor em aberto',
      valor: formatarMoeda(valorAberto),
      detalhe: 'oportunidades em andamento',
      tom: 'laranja',
    },
    {
      icone: 'relogio',
      rotulo: 'Follow-ups de hoje',
      valor: deHoje.length,
      detalhe: deHoje.length ? 'para fazer ainda hoje' : 'nenhum para hoje',
      tom: 'neutro',
    },
    {
      icone: 'alerta',
      rotulo: 'Follow-ups atrasados',
      valor: vencidos.length,
      detalhe: vencidos.length ? 'precisam de atenção agora' : 'nenhum — tudo em dia',
      tom: vencidos.length ? 'alerta' : 'neutro',
    },
    {
      icone: 'check',
      rotulo: 'Negócios fechados',
      valor: fechados.length,
      detalhe: `${formatarMoeda(valorFechado)} conquistados`,
      tom: 'neutro',
    },
  ]

  if (total === 0) {
    return (
      <div className="estado-vazio-grande">
        <span className="estado-vazio-icone">
          <Icon nome="clientes" size={30} />
        </span>
        <h2>Nenhum cliente por aqui ainda</h2>
        <p>
          Cadastre seu primeiro cliente e comece a organizar seu funil de vendas. Seus dados
          ficam salvos neste navegador, sem mensalidade e sem cadastro.
        </p>
        <button className="botao-primario" onClick={() => onNovo('novo')}>
          <Icon nome="mais" size={16} /> Novo cliente
        </button>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <div className="cards-indicadores">
        {indicadores.map((ind) => (
          <div
            key={ind.rotulo}
            className={`indicador ${ind.tom === 'alerta' ? 'indicador-alerta' : ''}`}
          >
            <span className={`indicador-icone tom-${ind.tom}`}>
              <Icon nome={ind.icone} size={19} />
            </span>
            <span className="indicador-rotulo">{ind.rotulo}</span>
            <strong
              className={`indicador-valor ${ind.tom === 'laranja' ? 'destaque' : ''} ${
                ind.tom === 'alerta' ? 'valor-alerta' : ''
              }`}
            >
              {ind.valor}
            </strong>
            <span className="indicador-detalhe">{ind.detalhe}</span>
          </div>
        ))}
      </div>

      <div className="grade-graficos">
        <section className="painel">
          <header className="painel-topo">
            <div>
              <h2>Funil de vendas</h2>
              <p>Clientes e valores por etapa</p>
            </div>
            <button className="botao-link" onClick={() => onIrPara('funil')}>
              Abrir funil <Icon nome="seta" size={14} />
            </button>
          </header>
          <div className="grafico-funil">
            {funil.map((f) => (
              <button
                key={f.id}
                className="grafico-funil-linha"
                onClick={() => onIrPara('funil')}
                title={`${f.label}: ${f.qtd} cliente(s) · ${formatarMoeda(f.valor)}`}
              >
                <span className="grafico-funil-rotulo">{f.label}</span>
                <span className="grafico-funil-trilha">
                  <span
                    className={`grafico-funil-barra ${f.id === 'fechado' ? 'barra-fechado' : ''}`}
                    style={{ width: `${Math.max(f.qtd ? 8 : 0, (f.qtd / maiorQtdFunil) * 100)}%` }}
                  />
                </span>
                <span className="grafico-funil-numeros">
                  <strong>{f.qtd}</strong>
                  <small>{formatarMoeda(f.valor)}</small>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="painel">
          <header className="painel-topo">
            <div>
              <h2>Novos clientes</h2>
              <p>Últimos 6 meses</p>
            </div>
            <span className="painel-icone">
              <Icon nome="tendencia" size={18} />
            </span>
          </header>
          <div className="grafico-meses" role="img" aria-label="Novos clientes por mês">
            {meses.map((mes) => (
              <div key={mes.chave} className="grafico-mes" title={`${mes.rotuloCompleto}: ${mes.qtd}`}>
                <span className="grafico-mes-valor">{mes.qtd > 0 ? mes.qtd : ''}</span>
                <span className="grafico-mes-trilha">
                  <span
                    className="grafico-mes-barra"
                    style={{ height: `${(mes.qtd / maiorQtdMes) * 100}%` }}
                  />
                </span>
                <span className="grafico-mes-rotulo">{mes.rotulo}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grade-inferior">
        <section className="painel">
          <header className="painel-topo">
            <div>
              <h2>Follow-ups</h2>
              <p>
                {vencidos.length + deHoje.length > 0
                  ? `${vencidos.length + deHoje.length} precisam de você agora`
                  : 'Sua agenda de retornos'}
              </p>
            </div>
            <span className="painel-icone">
              <Icon nome="calendario" size={18} />
            </span>
          </header>

          {vencidos.length === 0 && deHoje.length === 0 && proximos.length === 0 && (
            <div className="estado-vazio">
              <Icon nome="check" size={22} />
              <p>Nenhum follow-up pendente. Tudo em dia!</p>
            </div>
          )}

          {[...vencidos, ...deHoje].map((c) => (
            <button key={c.id} className="linha-followup" onClick={() => onVer(c)}>
              <Avatar nome={c.nome} size={34} />
              <span className="linha-followup-nome">
                {c.nome}
                {c.empresa ? <small>{c.empresa}</small> : null}
              </span>
              <span
                className={`selo ${
                  statusFollowUp(c) === 'vencido' ? 'selo-vencido' : 'selo-hoje'
                }`}
              >
                {statusFollowUp(c) === 'vencido' ? 'Vencido' : 'Hoje'}
              </span>
              <span className="linha-followup-data">{formatarData(c.followUp)}</span>
            </button>
          ))}

          {proximos.length > 0 && (
            <>
              <h3 className="painel-subtitulo">Próximos</h3>
              {proximos.map((c) => (
                <button key={c.id} className="linha-followup" onClick={() => onVer(c)}>
                  <Avatar nome={c.nome} size={34} />
                  <span className="linha-followup-nome">
                    {c.nome}
                    {c.empresa ? <small>{c.empresa}</small> : null}
                  </span>
                  <span className="selo selo-futuro">Agendado</span>
                  <span className="linha-followup-data">{formatarData(c.followUp)}</span>
                </button>
              ))}
            </>
          )}
        </section>

        <section className="painel">
          <header className="painel-topo">
            <div>
              <h2>Clientes recentes</h2>
              <p>Últimos adicionados</p>
            </div>
            <button className="botao-link" onClick={() => onIrPara('clientes')}>
              Ver todos <Icon nome="seta" size={14} />
            </button>
          </header>
          {recentes.map((c) => (
            <button key={c.id} className="linha-cliente" onClick={() => onVer(c)}>
              <Avatar nome={c.nome} size={38} />
              <span className="linha-cliente-info">
                <strong>{c.nome}</strong>
                <small>
                  {c.empresa || 'Sem empresa'} · {formatarDataExtensa(c.criadoEm)}
                </small>
              </span>
              {Number(c.valor) > 0 && (
                <span className="linha-cliente-valor">{formatarMoeda(c.valor)}</span>
              )}
            </button>
          ))}
        </section>
      </div>
    </div>
  )
}
