# 🌐 Guia da API REST & Swagger

A API REST do Cinema CRUD é servida por padrão na porta `3000`.

- **Base URL:** `http://localhost:3000`
- **Swagger UI Interativo:** `http://localhost:3000/api-docs` (ou `/docs`)
- **Health Check:** `GET http://localhost:3000/`

---

## 📌 Resumo dos Endpoints

| Método | Rota        | Descrição                               |
| :----- | :---------- | :-------------------------------------- |
| `GET`  | `/`         | Rota raiz de status da API              |
| `GET`  | `/api-docs` | Interface gráfica interativa do Swagger |
| `POST` | `/customer` | Cadastro de novo cliente                |
| `POST` | `/movie`    | Cadastro de novo filme                  |
| `POST` | `/room`     | Cadastro de nova sala                   |
| `POST` | `/session`  | Agendamento de nova sessão              |
| `POST` | `/ticket`   | Compra de ingresso                      |

---

## 📖 Especificação Detalhada

### 1. `POST /customer` - Cadastrar Cliente

**Request Body:**

```json
{
  "name": "Arthur Carvalho",
  "email": "arthur@exemplo.com"
}
```

**Response `201 Created`:**

```json
{
  "customer": {
    "id": "98ffcd39-9ec1-43e0-bdd2-5d7cf0786ef5",
    "name": "Arthur Carvalho",
    "email": "arthur@exemplo.com",
    "createdAt": "2026-08-17T19:16:27.891Z"
  }
}
```

**Response `400 Bad Request`:**

```json
{
  "error": "Já existe um cliente cadastrado com este e-mail"
}
```

---

### 2. `POST /movie` - Cadastrar Filme

**Request Body:**

```json
{
  "title": "Interestelar",
  "durationMinutes": 169,
  "genre": "Ficção Científica",
  "ageRating": "12"
}
```

**Response `201 Created`:**

```json
{
  "movie": {
    "id": "c64ab25e-8f06-43e3-884f-bae477a927cf",
    "title": "Interestelar",
    "durationMinutes": 169,
    "genre": "Ficção Científica",
    "ageRating": "12",
    "createdAt": "2026-08-17T19:24:18.513Z"
  }
}
```

---

### 3. `POST /room` - Cadastrar Sala

**Request Body:**

```json
{
  "name": "Sala IMAX 1",
  "capacity": 120
}
```

**Response `201 Created`:**

```json
{
  "room": {
    "id": "f50637b0-a3d7-40d1-82ad-578bc4b192b4",
    "name": "Sala IMAX 1",
    "capacity": 120
  }
}
```

---

### 4. `POST /session` - Agendar Sessão

**Request Body:**

```json
{
  "movieId": "c64ab25e-8f06-43e3-884f-bae477a927cf",
  "roomId": "f50637b0-a3d7-40d1-82ad-578bc4b192b4",
  "startTime": "2026-10-10T20:00:00.000Z",
  "price": 45.0
}
```

**Response `201 Created`:**

```json
{
  "session": {
    "id": "9749d168-2bd2-4113-9ce4-d5790363bd85",
    "movieId": "c64ab25e-8f06-43e3-884f-bae477a927cf",
    "roomId": "f50637b0-a3d7-40d1-82ad-578bc4b192b4",
    "startTime": "2026-10-10T20:00:00.000Z",
    "price": 45,
    "seatsAvailable": 120
  }
}
```

---

### 5. `POST /ticket` - Comprar Ingresso

**Request Body:**

```json
{
  "sessionId": "9749d168-2bd2-4113-9ce4-d5790363bd85",
  "customerId": "98ffcd39-9ec1-43e0-bdd2-5d7cf0786ef5",
  "seatNumber": "F12"
}
```

**Response `201 Created`:**

```json
{
  "ticket": {
    "id": "162173cb-61ee-4fd8-8588-7954d1581394",
    "sessionId": "9749d168-2bd2-4113-9ce4-d5790363bd85",
    "customerId": "98ffcd39-9ec1-43e0-bdd2-5d7cf0786ef5",
    "seatNumber": "F12",
    "purchasedAt": "2026-08-17T19:24:18.635Z"
  }
}
```

**Response `400 Bad Request` (ex: assento ocupado):**

```json
{
  "error": "Assento já ocupado"
}
```
