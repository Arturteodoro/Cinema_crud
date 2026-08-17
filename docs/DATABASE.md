# 🗄️ Banco de Dados & Modelagem

O projeto utiliza o banco de dados relacional **PostgreSQL** para persistência, gerenciado pelo **TypeORM** através do padrão **Data Mapper**.

---

## 📐 Diagrama Entidade-Relacionamento (ER)

```mermaid
erDiagram
    CUSTOMERS ||--o{ TICKETS : "compra"
    MOVIES ||--o{ SESSIONS : "exibido em"
    ROOMS ||--o{ SESSIONS : "abriga"
    SESSIONS ||--o{ TICKETS : "possui"

    CUSTOMERS {
        uuid id PK
        varchar name "NOT NULL"
        varchar email "UNIQUE, NOT NULL"
        timestamp created_at "DEFAULT CURRENT_TIMESTAMP"
    }

    MOVIES {
        uuid id PK
        varchar title "NOT NULL"
        varchar genre "NOT NULL"
        integer duration_minutes "NOT NULL"
        varchar age_rating "NOT NULL"
        timestamp created_at "DEFAULT CURRENT_TIMESTAMP"
    }

    ROOMS {
        uuid id PK
        varchar name "NOT NULL"
        integer capacity "NOT NULL"
    }

    SESSIONS {
        uuid id PK
        uuid movie_id FK "REFERENCES movies(id)"
        uuid room_id FK "REFERENCES rooms(id)"
        timestamp start_time "NOT NULL"
        numeric price "NUMERIC(10,2), NOT NULL"
        integer seats_available "NOT NULL"
    }

    TICKETS {
        uuid id PK
        uuid customer_id FK "REFERENCES customers(id)"
        uuid session_id FK "REFERENCES sessions(id)"
        varchar seat_number "NOT NULL"
        timestamp purchased_at "DEFAULT CURRENT_TIMESTAMP"
    }
```

---

## 📋 Schema SQL de Criação das Tabelas

```sql
-- 1. Clientes
CREATE TABLE IF NOT EXISTS customers (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Filmes
CREATE TABLE IF NOT EXISTS movies (
    id UUID PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    genre VARCHAR(100) NOT NULL,
    duration_minutes INTEGER NOT NULL,
    age_rating VARCHAR(10) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Salas
CREATE TABLE IF NOT EXISTS rooms (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    capacity INTEGER NOT NULL
);

-- 4. Sessões
CREATE TABLE IF NOT EXISTS sessions (
    id UUID PRIMARY KEY,
    movie_id UUID NOT NULL REFERENCES movies(id),
    room_id UUID NOT NULL REFERENCES rooms(id),
    start_time TIMESTAMP NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    seats_available INTEGER NOT NULL
);

-- 5. Ingressos
CREATE TABLE IF NOT EXISTS tickets (
    id UUID PRIMARY KEY,
    customer_id UUID NOT NULL REFERENCES customers(id),
    session_id UUID NOT NULL REFERENCES sessions(id),
    seat_number VARCHAR(10) NOT NULL,
    purchased_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🔄 Padrão Data Mapper e Transformers

Para evitar o acoplamento do framework de ORM (TypeORM) com as Entidades de Domínio, o projeto utiliza o padrão **Data Mapper com Transformers**:

1. **Modelos (`*Model`):** Classes com anotações `@Entity`, `@Column`, `@PrimaryColumn` que refletem estritamente as tabelas do PostgreSQL.
2. **Entidades (`domain/entity/`):** Classes puras TypeScript sem nenhuma anotação de banco de dados.
3. **Transformers (`*Transformer`):** Classes estáticas com métodos `toEntity(model)` e `toModel(entity)` para converter entre as representações.

### Exemplo de Fluxo:

```mermaid
sequenceDiagram
    participant Repo as CustomerRepository
    participant Trans as CustomerTransformer
    participant TypeORM as TypeORM Repository
    participant DB as PostgreSQL

    Repo->>Trans: toModel(CustomerEntity)
    Trans-->>Repo: CustomerModel
    Repo->>TypeORM: save(CustomerModel)
    TypeORM->>DB: INSERT INTO customers ...
    DB-->>TypeORM: Dados salvos
    TypeORM-->>Repo: SavedCustomerModel
    Repo->>Trans: toEntity(SavedCustomerModel)
    Trans-->>Repo: SavedCustomerEntity
```
