# Rockety CRM — Grátis

Um CRM completo, gratuito e de código aberto para pequenas empresas e prestadores de serviço organizarem clientes, funil de vendas e follow-ups — **100% no navegador, sem servidor, sem cadastro e sem mensalidade**.

Os dados ficam salvos no próprio navegador (localStorage). Você pode exportar e importar tudo em JSON quando quiser: os dados são seus.

## Funcionalidades

- **Dashboard completo**: indicadores com ícones, gráfico do funil por etapa (clientes e valores), gráfico de novos clientes dos últimos 6 meses, follow-ups do dia e clientes recentes.
- **Funil de vendas em Kanban** com as etapas *Novo lead → Contato → Proposta → Negociação → Fechado*, com arrastar e soltar entre as colunas, somatório por coluna e cartões com avatar, empresa, valor, telefone e etiquetas.
- **Ficha do cliente**: painel de detalhes com todas as informações, etiquetas (tags) e **histórico de interações** em linha do tempo — registre ligações, conversas de WhatsApp, reuniões, propostas enviadas e notas.
- **Cadastro completo de clientes**: nome, empresa, telefone/WhatsApp (com link direto para conversa), e-mail, valor estimado, origem, observações, etiquetas e data do próximo follow-up.
- **Lista de clientes** com busca global (nome, empresa, e-mail, telefone, origem ou etiqueta) e filtro por etapa.
- **Alerta visual de follow-up vencido** no dashboard, no funil e na lista — nenhum cliente esquecido.
- **Configurações**: nome da sua empresa no topo do CRM, exportar/importar dados em JSON (backup e migração entre computadores) e limpeza total dos dados.
- **Dados de exemplo** na primeira abertura, para você ver funcionando — e um botão para limpar tudo e começar do zero.

## Como rodar

Pré-requisitos: [Node.js](https://nodejs.org) 18 ou superior.

```bash
# 1. Instale as dependências
npm install

# 2. Rode em modo de desenvolvimento
npm run dev
```

O Vite vai mostrar o endereço local (geralmente `http://localhost:5173`). É só abrir no navegador.

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Como usar

1. **Adicione clientes** pelo botão `+ Novo cliente` ou pelo `+ Novo cliente` de cada coluna do funil.
2. **Arraste os cartões** entre as colunas conforme a conversa avança.
3. **Preencha o próximo follow-up** de cada cliente: o painel avisa o que é hoje e o que já venceu.
4. **Faça backup** de tempos em tempos com o botão **Exportar JSON**. Para restaurar, use **Importar JSON**.

> Atenção: como os dados vivem no navegador, limpar os dados de navegação do browser apaga o CRM. O backup em JSON resolve isso.

## Tecnologias

- [React](https://react.dev) + [Vite](https://vitejs.dev)
- Persistência em `localStorage` (nenhum backend)
- Arrastar e soltar com a API nativa de Drag and Drop do HTML5

## Licença

Distribuído sob a licença [MIT](LICENSE). Use, copie, modifique e compartilhe à vontade — inclusive comercialmente. Se este projeto ajudar sua empresa, considere conhecer o trabalho da Rockety. 🙂

---

_Um projeto aberto da **Rockety** — [rockety.dev.br](https://rockety.dev.br)_
_Sites, sistemas sob medida e automação com inteligência artificial para empresas que querem vender mais._
