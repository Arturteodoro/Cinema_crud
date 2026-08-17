# 🎬 Cinema CRUD - Documentação Técnica

Bem-vindo à documentação oficial do projeto **Cinema CRUD API**. Este documento serve como ponto de partida e índice para toda a arquitetura, modelagem de dados, regras de negócio e instruções de execução da aplicação.

---

## 📚 Índice da Documentação

| Documento                                                      | Descrição                                                                                                              |
| :------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------- |
| 🏗️ [**Arquitetura do Sistema**](./ARCHITECTURE.md)             | Detalhamento dos princípios de Clean Architecture, camadas (Delivery, Domain, Infrastructure), SOLID e fluxo de dados. |
| 🗄️ [**Banco de Dados & Modelagem**](./DATABASE.md)             | Diagrama Entidade-Relacionamento (ER), schema SQL, modelos TypeORM e padrão Data Mapper com Transformers.              |
| ⚙️ [**Casos de Uso & Regras de Negócio**](./USE_CASES.md)      | Especificação das regras de negócio de Clientes, Filmes, Salas, Sessões e Ingressos.                                   |
| 🌐 [**Guia da API & Swagger**](./API.md)                       | Especificação de rotas HTTP, payloads de entrada e saída, códigos de status e integração com Swagger UI.               |
| 🚀 [**Como Executar (Getting Started)**](./GETTING_STARTED.md) | Pré-requisitos, variáveis de ambiente, execução via Docker e scripts npm disponíveis.                                  |

---

## 🎯 Visão Geral do Projeto

O **Cinema CRUD** é uma API REST desenvolvida em **Node.js** com **TypeScript**, focada no gerenciamento das operações essenciais de um cinema:

- Cadastro e validação de clientes com unicidade de e-mail.
- Cadastro e classificação indicativa de filmes.
- Cadastro e controle de capacidade de salas de exibição.
- Agendamento de sessões vinculadas a filmes e salas com controle de horários.
- Compra de ingressos com validação atômica de assento e controle de disponibilidade.

---

## 🛠️ Stack Tecnológica

- **Linguagem:** [TypeScript](https://www.typescriptlang.org/) (ES2021 / Node16)
- **Runtime:** [Node.js](https://nodejs.org/)
- **Framework Web:** [Express 5](https://expressjs.com/)
- **Banco de Dados:** [PostgreSQL](https://www.postgresql.org/)
- **ORM / Persistência:** [TypeORM](https://typeorm.io/) (utilizado no padrão Data Mapper)
- **Documentação de API:** [Swagger UI Express](https://swagger.io/) (OpenAPI 3.0)
- **Executor & Watcher:** [tsx](https://github.com/privatenumber/tsx)
- **Padronização e Estilo de Código:** [Prettier](https://prettier.io/)
