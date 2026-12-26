import { useState } from 'react'
import { Icon } from './Icons'

export default function Settings({
  config,
  onSalvarConfig,
  totalClientes,
  onExportar,
  onImportarClick,
  onLimpar,
}) {
  const [empresa, setEmpresa] = useState(config.empresa || '')
  const [salvo, setSalvo] = useState(false)

  const salvar = (e) => {
    e.preventDefault()
    onSalvarConfig({ ...config, empresa: empresa.trim() })
    setSalvo(true)
    window.setTimeout(() => setSalvo(false), 2500)
  }

  return (
    <div className="configuracoes">
      <section className="painel">
        <header className="painel-topo">
          <div>
            <h2>Sua empresa</h2>
            <p>O nome aparece no topo do CRM, ao lado do menu.</p>
          </div>
          <span className="painel-icone">
            <Icon nome="empresa" size={18} />
          </span>
        </header>
        <form className="config-form" onSubmit={salvar}>
          <label className="campo">
            <span>Nome da empresa</span>
            <input
              value={empresa}
              onChange={(e) => setEmpresa(e.target.value)}
              placeholder="Ex.: Minha Empresa Ltda."
              maxLength={60}
            />
          </label>
          <button type="submit" className="botao-primario">
            {salvo ? 'Salvo!' : 'Salvar'}
          </button>
        </form>
      </section>

      <section className="painel">
        <header className="painel-topo">
          <div>
            <h2>Seus dados</h2>
            <p>
              {totalClientes} cliente(s) salvos neste navegador. Faça backup regularmente —
              os dados vivem apenas neste aparelho.
            </p>
          </div>
          <span className="painel-icone">
            <Icon nome="download" size={18} />
          </span>
        </header>
        <div className="config-acoes">
          <button className="botao-secundario" onClick={onExportar}>
            <Icon nome="download" size={15} /> Exportar backup (JSON)
          </button>
          <button className="botao-secundario" onClick={onImportarClick}>
            <Icon nome="upload" size={15} /> Importar backup (JSON)
          </button>
          <button className="botao-secundario botao-acao-perigo" onClick={onLimpar}>
            <Icon nome="lixeira" size={15} /> Apagar todos os dados
          </button>
        </div>
      </section>

      <section className="painel painel-sobre">
        <header className="painel-topo">
          <div>
            <h2>Sobre o Rockety CRM</h2>
            <p>Um projeto aberto da Rockety, feito para pequenas empresas venderem melhor.</p>
          </div>
          <span className="marca-simbolo marca-simbolo-menor">R</span>
        </header>
        <p className="sobre-texto">
          O Rockety CRM é gratuito, roda 100% no navegador e não pede cadastro: seus clientes,
          seu funil e seus follow-ups ficam salvos apenas no seu aparelho. Precisa de algo sob
          medida para a sua empresa — com equipe, nuvem e automações? A Rockety cria sistemas
          completos para o seu negócio.
        </p>
        <a
          className="botao-link"
          href="https://rockety.dev.br"
          target="_blank"
          rel="noreferrer"
        >
          Conhecer a Rockety <Icon nome="seta" size={14} />
        </a>
      </section>
    </div>
  )
}
