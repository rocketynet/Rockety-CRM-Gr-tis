# Rockety CRM — Grátis

**O CRM completo que a Rockety construiu — e liberou de graça, com código aberto.**

![React](https://img.shields.io/badge/React-18-FF7A1A) ![Vite](https://img.shields.io/badge/Vite-5-FF7A1A) ![Licença MIT](https://img.shields.io/badge/Licen%C3%A7a-MIT-FF7A1A) ![Preço](https://img.shields.io/badge/Pre%C3%A7o-GR%C3%81TIS-2EA44F)

Clientes, funil de vendas e follow-ups organizados num sistema só — **100% no navegador, sem servidor, sem cadastro e sem mensalidade**. Os dados ficam salvos no seu próprio navegador e você pode exportar e importar tudo em JSON quando quiser: os dados são seus.

---

## O sistema

### Painel de controle
Indicadores da operação, gráfico do funil por etapa, novos clientes por mês e os follow-ups do dia — com os atrasados destacados em vermelho, para nenhum cliente ser esquecido.

![Painel do Rockety CRM](prints/dashboard.png)

### Funil de vendas
Kanban com arrastar e soltar nas etapas **Novo lead → Contato → Proposta → Negociação → Fechado**, com valor somado por coluna e o botão de WhatsApp direto no cartão do cliente.

![Funil de vendas do Rockety CRM](prints/funil.png)

### Ficha do cliente
A história completa de cada cliente: contatos, etiquetas, observações e a **linha do tempo de interações** — ligação, WhatsApp, reunião, proposta enviada e notas, tudo registrado.

![Ficha do cliente no Rockety CRM](prints/cliente.png)

---

## Funcionalidades

- **Dashboard completo** — indicadores, gráfico do funil (clientes e valores por etapa), gráfico de novos clientes dos últimos 6 meses, follow-ups e clientes recentes
- **Funil em Kanban** — arrastar e soltar entre colunas, somatório por etapa, cartões com avatar, empresa, valor, telefone e etiquetas
- **Ficha do cliente** — detalhes completos, etiquetas e histórico de interações em linha do tempo
- **Cadastro completo** — nome, empresa, telefone/WhatsApp (com link direto para a conversa), e-mail, valor estimado, origem, observações e próximo follow-up
- **Busca global e lista de clientes** — encontre por nome, empresa, e-mail, telefone, origem ou etiqueta, com filtro por etapa
- **Alerta de follow-up vencido** — no painel, no funil e na lista
- **Configurações** — o nome da sua empresa no topo do sistema, exportar/importar dados em JSON e limpeza total
- **Dados de exemplo** na primeira abertura, para ver funcionando — e um botão para limpar tudo e começar do zero

## Como rodar

Pré-requisito: [Node.js](https://nodejs.org) 18 ou superior.

```bash
# 1. Instale as dependências
npm install

# 2. Rode em modo de desenvolvimento
npm run dev
```

O Vite mostra o endereço local (geralmente `http://localhost:5173`). É só abrir no navegador.

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Como usar

1. **Adicione clientes** pelo botão `+ Novo cliente` ou direto em uma coluna do funil
2. **Arraste os cartões** entre as colunas conforme a conversa avança
3. **Preencha o próximo follow-up** de cada cliente: o painel avisa o que é hoje e o que já venceu
4. **Registre as interações** na ficha do cliente, para nunca perder o fio da conversa
5. **Faça backup** de tempos em tempos com **Exportar JSON**; para restaurar, use **Importar JSON**

> **Atenção:** como os dados vivem no navegador, limpar os dados de navegação apaga o CRM. O backup em JSON resolve isso.

## Tecnologias

- [React](https://react.dev) + [Vite](https://vitejs.dev)
- Persistência em `localStorage` — nenhum backend, nenhum banco de dados
- Arrastar e soltar nativo (HTML5), gráficos em SVG/divs — nenhuma biblioteca pesada

## Quer um sistema sob medida?

Este CRM é gratuito e aberto para qualquer empresa usar. Se a sua empresa precisa de um sistema feito **do seu jeito** — com as suas etapas, suas regras e suas integrações — a **Rockety** constrói para você.

- Site: [rockety.dev.br](https://rockety.dev.br)
- WhatsApp: (31) 99336-4566
- Instagram: [@rocketydev](https://instagram.com/rocketydev)

## Licença

Distribuído sob a licença [MIT](LICENSE) — use, copie e adapte à vontade, inclusive comercialmente.

---

_Um projeto aberto da **Rockety** — sites, sistemas e automação com IA para empresas que querem vender mais._
