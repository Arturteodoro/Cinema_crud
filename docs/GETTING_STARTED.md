# 🚀 Guia de Execução (Getting Started)

Siga os passos abaixo para configurar o ambiente e executar o projeto localmente.

---

## 📋 Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18+ recomendada)
- [npm](https://www.npmjs.com/)
- [Docker](https://www.docker.com/) (para subir o PostgreSQL de forma rápida)

---

## 🛠️ Passo a Passo de Instalação

### 1. Clonar o repositório e acessar a pasta

```bash
git clone https://github.com/Arturteodoro/Cinema_crud.git
cd Cinema_crud
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Configurar as Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com as seguintes configurações:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=cinema
```

---

## 🐳 Subindo o Banco de Dados com Docker

### 1. Iniciar o container do PostgreSQL:

```bash
docker run -d \
  --name cinema-postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=cinema \
  -p 5432:5432 \
  postgres:alpine
```

### 2. Criar as tabelas no PostgreSQL:

```bash
docker exec -i cinema-postgres psql -U postgres -d cinema << 'EOF'
CREATE TABLE IF NOT EXISTS customers (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS movies (
    id UUID PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    genre VARCHAR(100) NOT NULL,
    duration_minutes INTEGER NOT NULL,
    age_rating VARCHAR(10) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS rooms (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    capacity INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
    id UUID PRIMARY KEY,
    movie_id UUID NOT NULL REFERENCES movies(id),
    room_id UUID NOT NULL REFERENCES rooms(id),
    start_time TIMESTAMP NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    seats_available INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS tickets (
    id UUID PRIMARY KEY,
    customer_id UUID NOT NULL REFERENCES customers(id),
    session_id UUID NOT NULL REFERENCES sessions(id),
    seat_number VARCHAR(10) NOT NULL,
    purchased_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
EOF
```

---

## 💻 Executando o Servidor

### Modo de Desenvolvimento (com auto-reload):

```bash
npm run dev
```

### Modo de Produção:

```bash
npm run build
npm start
```

---

## 📜 Scripts npm Disponíveis

| Comando                | Descrição                                                      |
| :--------------------- | :------------------------------------------------------------- |
| `npm run dev`          | Inicia o servidor em modo de desenvolvimento com `tsx watch`.  |
| `npm start`            | Inicia o servidor em modo direto via `tsx`.                    |
| `npm run build`        | Compila os arquivos TypeScript para a pasta `dist/` via `tsc`. |
| `npm run format`       | Executa o **Prettier** e formata todos os arquivos do projeto. |
| `npm run format:check` | Verifica a conformidade de formatação de todos os arquivos.    |

---

## 🧪 Testando a Aplicação

Com o servidor rodando em `http://localhost:3000`:

1. Acesse o **Swagger UI** no navegador: [http://localhost:3000/api-docs](http://localhost:3000/api-docs)
2. Você pode testar todos os endpoints diretamente pela interface gráfica clicando em **Try it out** e **Execute**.
