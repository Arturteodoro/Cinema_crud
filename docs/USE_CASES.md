# ⚙️ Casos de Uso & Regras de Negócio

Este documento detalha todos os casos de uso implementados no sistema, suas regras de validação, tratamento de erros e entidades manipuladas.

---

## 1. 👤 Criar Cliente (`CreateCustomerUseCase`)

- **Objetivo:** Registrar um novo cliente para compra de ingressos.
- **Entrada:** `name` (string), `email` (string).
- **Saída:** Objeto `Customer` criado com `id`, `name`, `email`, `createdAt`.

### 🛡️ Regras de Validação & Negócio:

1. **Nome:** Obrigatório e não pode ser composto apenas por espaços vazios.
2. **E-mail:** Obrigatório, deve atender ao padrão de regex `^[^\s@]+@[^\s@]+\.[^\s@]+$`.
3. **Unicidade de E-mail:** O caso de uso consulta o banco via `GetCustomerByEmailUseCaseRepositoryInterface`. Se o e-mail já existir, retorna o erro: `"Já existe um cliente cadastrado com este e-mail"`.

---

## 2. 🎥 Criar Filme (`CreateMovieUseCase`)

- **Objetivo:** Cadastrar um novo filme no catálogo do cinema.
- **Entrada:** `title` (string), `durationMinutes` (number), `genre` (string), `ageRating` (string).
- **Saída:** Objeto `Movie` criado com `id`, `title`, `durationMinutes`, `genre`, `ageRating`, `createdAt`.

### 🛡️ Regras de Validação & Negócio:

1. **Título:** Obrigatório e limitado a no máximo 150 caracteres.
2. **Duração:** Obrigatória, deve ser maior que 0 e menor ou igual a 600 minutos.
3. **Gênero:** Obrigatório e não pode ser vazio.
4. **Classificação Indicativa:** Obrigatória, deve ser exatamente uma das opções permitidas: `L`, `10`, `12`, `14`, `16`, `18`.

---

## 3. 🚪 Criar Sala (`CreateRoomUseCase`)

- **Objetivo:** Cadastrar uma sala de cinema com sua capacidade total de assentos.
- **Entrada:** `name` (string), `capacity` (number).
- **Saída:** Objeto `Room` criado com `id`, `name`, `capacity`.

### 🛡️ Regras de Validação & Negócio:

1. **Nome:** Obrigatório e não pode ser vazio.
2. **Capacidade:** Obrigatória, deve ser maior que 0 e no máximo 500 assentos.

---

## 4. 📅 Criar Sessão (`CreateSessionUseCase`)

- **Objetivo:** Agendar uma exibição de filme em uma sala específica e horário determinado.
- **Entrada:** `movieId` (UUID), `roomId` (UUID), `startTime` (Date), `price` (number).
- **Saída:** Objeto `Session` criado com `id`, `movieId`, `roomId`, `startTime`, `price`, `seatsAvailable`.

### 🛡️ Regras de Validação & Negócio:

1. **Filme:** Obrigatório. O caso de uso verifica no banco se o filme existe via `GetMovieUseCaseRepositoryInterface`. Se não existir, retorna `"Filme não encontrado"`.
2. **Sala:** Obrigatória. O caso de uso verifica no banco se a sala existe via `GetRoomUseCaseRepositoryInterface`. Se não existir, retorna `"Sala não encontrada"`.
3. **Horário:** Obrigatório. Não é permitido criar sessões com horário no passado (`startTime < Date.now()`).
4. **Preço:** Obrigatório e deve ser maior que 0.
5. **Assentos Iniciais:** O valor de `seatsAvailable` da sessão é automaticamente inicializado com a capacidade total da sala associada (`room.capacity`).

---

## 5. 🎟️ Comprar Ingresso (`BuyTicketUseCase`)

- **Objetivo:** Realizar a compra de um ingresso para uma sessão de cinema, reservando o assento e diminuindo a contagem de vagas.
- **Entrada:** `sessionId` (UUID), `customerId` (UUID), `seatNumber` (string).
- **Saída:** Objeto `Ticket` criado com `id`, `sessionId`, `customerId`, `seatNumber`, `purchasedAt`.

### 🛡️ Regras de Validação & Negócio:

1. **Campos Obrigatórios:** `sessionId`, `customerId` e `seatNumber` não podem ser nulos ou vazios.
2. **Existência da Sessão:** O caso de uso consulta a sessão via `GetSessionUseCaseRepositoryInterface`. Se não existir, retorna `"Sessão não encontrada"`.
3. **Lotação da Sessão:** Verifica se `session.seatsAvailable <= 0`. Se não houver vagas, retorna `"Sessão esgotada"`.
4. **Unicidade do Assento:** Consulta se o assento já foi comprado para a mesma sessão via `IsSeatTakenUseCaseRepositoryInterface`. Se já estiver ocupado, retorna `"Assento já ocupado"`.
5. **Decremento de Vagas:** Ao concluir a compra do ingresso, o caso de uso atualiza a sessão decrementando o número de assentos disponíveis (`seatsAvailable - 1`) via `UpdateSeatsAvailableUseCaseRepositoryInterface`.
