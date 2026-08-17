import { randomUUID } from "crypto";
import { Ticket } from "../entity/ticket";
import {
  BuyTicketUseCaseRequest,
  BuyTicketUseCaseResponse,
} from "./UCIO/buyTicket";
import {
  CreateTicketUseCaseRepositoryInterface,
  IsSeatTakenUseCaseRepositoryInterface,
} from "./repository/ticketRepositoryInterface";
import {
  GetSessionUseCaseRepositoryInterface,
  UpdateSeatsAvailableUseCaseRepositoryInterface,
} from "./repository/sessionRepositoryInterface";

class BuyTicketUseCase {
  constructor(
    private readonly createTicketRepository: CreateTicketUseCaseRepositoryInterface,
    private readonly getSessionRepository: GetSessionUseCaseRepositoryInterface,
    private readonly updateSeatsAvailableRepository: UpdateSeatsAvailableUseCaseRepositoryInterface,
    private readonly isSeatTakenRepository: IsSeatTakenUseCaseRepositoryInterface,
  ) {}

  async execute(
    request: BuyTicketUseCaseRequest,
  ): Promise<BuyTicketUseCaseResponse> {
    try {
      // 1. Validação dos dados de entrada
      if (!request.sessionId) {
        return new BuyTicketUseCaseResponse(
          undefined,
          "A sessão é obrigatória",
        );
      }

      if (!request.customerId) {
        return new BuyTicketUseCaseResponse(
          undefined,
          "O cliente é obrigatório",
        );
      }

      if (!request.seatNumber || request.seatNumber.trim().length === 0) {
        return new BuyTicketUseCaseResponse(
          undefined,
          "O número do assento é obrigatório",
        );
      }

      // 2. Regras de negócio: verificar existência da sessão e disponibilidade
      const session = await this.getSessionRepository.getSession(
        request.sessionId,
      );

      if (!session) {
        return new BuyTicketUseCaseResponse(undefined, "Sessão não encontrada");
      }

      if (session.seatsAvailable <= 0) {
        return new BuyTicketUseCaseResponse(undefined, "Sessão esgotada");
      }

      // 3. Regra de negócio: verificar se o assento já foi comprado
      const seatTaken = await this.isSeatTakenRepository.isSeatTaken(
        request.sessionId,
        request.seatNumber.trim(),
      );

      if (seatTaken) {
        return new BuyTicketUseCaseResponse(undefined, "Assento já ocupado");
      }

      // 4. Criação do Ingresso (Entidade de Domínio)
      const ticket = new Ticket(
        randomUUID(),
        request.sessionId,
        request.customerId,
        request.seatNumber.trim(),
      );

      // 5. Persistência e atualização dos assentos disponíveis
      const savedTicket =
        await this.createTicketRepository.createTicket(ticket);

      await this.updateSeatsAvailableRepository.updateSeatsAvailable(
        session.id,
        session.seatsAvailable - 1,
      );

      return new BuyTicketUseCaseResponse(savedTicket);
    } catch (error) {
      console.error(error);

      return new BuyTicketUseCaseResponse(
        undefined,
        "Erro interno do servidor",
      );
    }
  }
}

export { BuyTicketUseCase };
