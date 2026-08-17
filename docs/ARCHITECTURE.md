# 🏗️ Arquitetura do Sistema

O projeto segue os princípios da **Clean Architecture** (Arquitetura Limpa), com inspiração em **DDD (Domain-Driven Design)** e **Ports and Adapters (Hexagonal Architecture)**. O objetivo principal é manter o núcleo de regras de negócio independente de frameworks, banco de dados ou detalhes de infraestrutura.

---

## 🏛️ Visão Geral das Camadas

A estrutura do código é dividida em três camadas principais dentro de `src/main`:

```
src/main/
├── delivery/         # Camada de Apresentação / Entrada (HTTP, Express, Swagger)
│   ├── cmd/          # Entrypoints da aplicação (server.ts)
│   ├── controller/   # Controllers HTTP
│   ├── docs/         # Definições OpenAPI / Swagger
│   └── router/       # Roteamento Express
│
├── domain/           # Camada de Domínio / Regras de Negócio Puras
│   ├── entity/       # Entidades de Domínio
│   └── usecase/      # Casos de Uso (Interactors / Application Services)
│       ├── repository/ # Interfaces (Portas de Saída) de Repositório
│       └── UCIO/       # DTOs de Entrada e Saída (Request / Response)
│
└── infrastructure/   # Camada de Infraestrutura / Detalhes Técnicos
    ├── internal/     # Acesso ao Banco de Dados (TypeORM, Modelos, Transformers)
    └── provider/     # Implementações concretas de Repositórios (Adaptadores)
```

---

## 📊 Diagrama de Dependência entre Camadas

Pela regra da Clean Architecture, as dependências apontam **sempre para dentro**, em direção ao Domínio:

```mermaid
flowchart TD
    subgraph Delivery ["1. Camada de Entrega (Delivery)"]
        Router["Express Router"]
        Controller["Controllers (HTTP)"]
        Swagger["Swagger UI"]
    end

    subgraph Domain ["2. Camada de Domínio (Domain - Core)"]
        UCIO["UCIO (Request / Response)"]
        UseCase["Casos de Uso (Use Cases)"]
        Entity["Entidades de Domínio"]
        RepoInterface["Interfaces de Repositório (Ports)"]
    end

    subgraph Infrastructure ["3. Camada de Infraestrutura (Infrastructure)"]
        RepoImpl["Implementação dos Repositórios (Adapters)"]
        TypeORM["TypeORM / DataSource"]
        Postgres["PostgreSQL"]
        Transformers["Data Transformers / Mappers"]
    end

    Router --> Controller
    Controller --> UCIO
    Controller --> UseCase
    UseCase --> Entity
    UseCase --> RepoInterface
    RepoImpl -.->|Implementa| RepoInterface
    RepoImpl --> Transformers
    Transformers --> TypeORM
    TypeORM --> Postgres
```

---

## 🔍 Detalhamento das Camadas

### 1. Camada de Domínio (`domain/`)

É o coração da aplicação. Não possui dependência de Express, TypeORM ou qualquer biblioteca externa.

- **`entity/`:** Representa os objetos de negócio com seus estados e identidades (`Customer`, `Movie`, `Room`, `Session`, `Ticket`).
- **`usecase/`:** Implementa a lógica da aplicação. Cada caso de uso é responsável por orquestrar validações, aplicar regras de negócio, invocar interfaces de repositório e persistir dados.
- **`usecase/repository/`:** Contém as **interfaces (portas)** que definem quais operações de banco de dados são necessárias, desacoplando o domínio do banco real (_Princípio da Inversão de Dependência_).
- **`usecase/UCIO/`:** Objetos de entrada (_Request_) e saída (_Response_) usados para trafegar dados de forma controlada entre os controllers e os casos de uso.

### 2. Camada de Entrega (`delivery/`)

Responsável por interagir com o mundo externo via HTTP:

- **Express Routers:** Definem as rotas HTTP e repassam a requisição para os controllers correspondentes.
- **Controllers:** Extraem parâmetros da requisição (`req.body`, `req.params`), instanciam os adaptadores necessários e acionam os casos de uso correspondentes.
- **Swagger Documentation:** Expõe a documentação interativa em `/api-docs`.

### 3. Camada de Infraestrutura (`infrastructure/`)

Implementa os detalhes técnicos e a comunicação com serviços externos:

- **`internal/database/postgresql/model/`:** Modelos de tabela mapeados com decorators do TypeORM.
- **`internal/database/postgresql/transformer/`:** Converte objetos do TypeORM (_Models_) em Entidades de Domínio puras e vice-versa (_Pattern Data Mapper_), evitando vazamento de anotações do TypeORM para o domínio.
- **`provider/repository/`:** Implementa as interfaces declaradas no domínio (`*RepositoryInterface`), executando as chamadas ao banco via TypeORM.

---

## 💡 Princípios SOLID Aplicados

1. **Single Responsibility Principle (SRP):** Cada caso de uso (`CreateMovieUseCase`, `BuyTicketUseCase`, etc.) possui uma única responsabilidade de negócio clara.
2. **Open/Closed Principle (OCP):** A troca de banco de dados (ex: de PostgreSQL para MySQL ou MongoDB) pode ser feita criando novas implementações de repositório sem alterar o Domínio.
3. **Liskov Substitution Principle (LSP):** As implementações de repositório cumprem estritamente os contratos das interfaces de repositório.
4. **Interface Segregation Principle (ISP):** Interfaces granulares de repositório (`GetMovieUseCaseRepositoryInterface`, `CreateMovieUseCaseRepositoryInterface`) evitam que uma classe dependa de métodos que não utiliza.
5. **Dependency Inversion Principle (DIP):** O caso de uso depende de abstrações (interfaces de repositório), nunca de classes concretas de banco de dados.
