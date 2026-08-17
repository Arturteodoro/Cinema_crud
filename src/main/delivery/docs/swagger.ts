export const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "Cinema CRUD API",
    version: "1.0.0",
    description:
      "Documentação interativa da API de Cinema (CRUD de Clientes, Filmes, Salas, Sessões e Ingressos).",
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Servidor Local",
    },
  ],
  tags: [
    { name: "Customer", description: "Gerenciamento de Clientes" },
    { name: "Movie", description: "Gerenciamento de Filmes" },
    { name: "Room", description: "Gerenciamento de Salas" },
    { name: "Session", description: "Gerenciamento de Sessões" },
    { name: "Ticket", description: "Compra e Gerenciamento de Ingressos" },
  ],
  paths: {
    "/customer": {
      post: {
        tags: ["Customer"],
        summary: "Criar novo cliente",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CreateCustomerRequest",
              },
            },
          },
        },
        responses: {
          "201": {
            description: "Cliente criado com sucesso",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/CustomerResponse",
                },
              },
            },
          },
          "400": {
            description: "Erro de validação ou e-mail duplicado",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
          "500": {
            description: "Erro interno do servidor",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
        },
      },
    },
    "/movie": {
      post: {
        tags: ["Movie"],
        summary: "Criar novo filme",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CreateMovieRequest",
              },
            },
          },
        },
        responses: {
          "201": {
            description: "Filme criado com sucesso",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/MovieResponse",
                },
              },
            },
          },
          "400": {
            description: "Erro de validação",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
          "500": {
            description: "Erro interno do servidor",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
        },
      },
    },
    "/room": {
      post: {
        tags: ["Room"],
        summary: "Criar nova sala",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CreateRoomRequest",
              },
            },
          },
        },
        responses: {
          "201": {
            description: "Sala criada com sucesso",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/RoomResponse",
                },
              },
            },
          },
          "400": {
            description: "Erro de validação",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
          "500": {
            description: "Erro interno do servidor",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
        },
      },
    },
    "/session": {
      post: {
        tags: ["Session"],
        summary: "Criar nova sessão de cinema",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/CreateSessionRequest",
              },
            },
          },
        },
        responses: {
          "201": {
            description: "Sessão criada com sucesso",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/SessionResponse",
                },
              },
            },
          },
          "400": {
            description: "Erro de validação",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
          "500": {
            description: "Erro interno do servidor",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
        },
      },
    },
    "/ticket": {
      post: {
        tags: ["Ticket"],
        summary: "Comprar ingresso para sessão",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/BuyTicketRequest",
              },
            },
          },
        },
        responses: {
          "201": {
            description: "Ingresso comprado com sucesso",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/TicketResponse",
                },
              },
            },
          },
          "400": {
            description: "Erro de validação",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
          "500": {
            description: "Erro interno do servidor",
            content: {
              "application/json": {
                schema: {
                  $ref: "#/components/schemas/ErrorResponse",
                },
              },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      ErrorResponse: {
        type: "object",
        properties: {
          error: {
            type: "string",
            example: "Mensagem descritiva do erro",
          },
        },
      },
      CreateCustomerRequest: {
        type: "object",
        required: ["name", "email"],
        properties: {
          name: {
            type: "string",
            example: "Arthur Carvalho",
          },
          email: {
            type: "string",
            format: "email",
            example: "arthur@exemplo.com",
          },
        },
      },
      CustomerResponse: {
        type: "object",
        properties: {
          customer: {
            type: "object",
            properties: {
              id: { type: "string", format: "uuid" },
              name: { type: "string" },
              email: { type: "string" },
              createdAt: { type: "string", format: "date-time" },
            },
          },
        },
      },
      CreateMovieRequest: {
        type: "object",
        required: ["title", "durationMinutes", "genre", "ageRating"],
        properties: {
          title: {
            type: "string",
            example: "Interestelar",
          },
          durationMinutes: {
            type: "integer",
            example: 169,
          },
          genre: {
            type: "string",
            example: "Ficção Científica",
          },
          ageRating: {
            type: "string",
            enum: ["L", "10", "12", "14", "16", "18"],
            example: "12",
          },
        },
      },
      MovieResponse: {
        type: "object",
        properties: {
          movie: {
            type: "object",
            properties: {
              id: { type: "string", format: "uuid" },
              title: { type: "string" },
              genre: { type: "string" },
              durationMinutes: { type: "integer" },
              ageRating: { type: "string" },
              createdAt: { type: "string", format: "date-time" },
            },
          },
        },
      },
      CreateRoomRequest: {
        type: "object",
        required: ["name", "capacity"],
        properties: {
          name: {
            type: "string",
            example: "Sala IMAX 1",
          },
          capacity: {
            type: "integer",
            example: 120,
          },
        },
      },
      RoomResponse: {
        type: "object",
        properties: {
          room: {
            type: "object",
            properties: {
              id: { type: "string", format: "uuid" },
              name: { type: "string" },
              capacity: { type: "integer" },
            },
          },
        },
      },
      CreateSessionRequest: {
        type: "object",
        required: ["movieId", "roomId", "startTime", "price"],
        properties: {
          movieId: {
            type: "string",
            format: "uuid",
            example: "c4b8b6c0-6f9a-4c2e-9d21-4f51e0413001",
          },
          roomId: {
            type: "string",
            format: "uuid",
            example: "a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d",
          },
          startTime: {
            type: "string",
            format: "date-time",
            example: "2026-09-01T20:00:00.000Z",
          },
          price: {
            type: "number",
            example: 45.0,
          },
        },
      },
      SessionResponse: {
        type: "object",
        properties: {
          session: {
            type: "object",
            properties: {
              id: { type: "string", format: "uuid" },
              movieId: { type: "string", format: "uuid" },
              roomId: { type: "string", format: "uuid" },
              startTime: { type: "string", format: "date-time" },
              price: { type: "number" },
              seatsAvailable: { type: "integer" },
            },
          },
        },
      },
      BuyTicketRequest: {
        type: "object",
        required: ["sessionId", "customerId", "seatNumber"],
        properties: {
          sessionId: {
            type: "string",
            format: "uuid",
            example: "c4b8b6c0-6f9a-4c2e-9d21-4f51e0413001",
          },
          customerId: {
            type: "string",
            format: "uuid",
            example: "98ffcd39-9ec1-43e0-bdd2-5d7cf0786ef5",
          },
          seatNumber: {
            type: "string",
            example: "F12",
          },
        },
      },
      TicketResponse: {
        type: "object",
        properties: {
          ticket: {
            type: "object",
            properties: {
              id: { type: "string", format: "uuid" },
              customerId: { type: "string", format: "uuid" },
              sessionId: { type: "string", format: "uuid" },
              seatNumber: { type: "string" },
              purchasedAt: { type: "string", format: "date-time" },
            },
          },
        },
      },
    },
  },
};
