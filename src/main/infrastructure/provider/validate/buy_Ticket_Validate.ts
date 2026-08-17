import { BuyTicketValidate } from "../../../domain/usecase/validate/buy_Ticket_Validate";
import { BuyTicketUseCaseRequest } from "../../../domain/usecase/UCIO/buyTicket";
import { GetSessionUseCaseRepositoryInterface } from "../../../domain/usecase/repository/sessionRepositoryInterface";

class BuyTicketValidateImpl implements BuyTicketValidate {
  constructor(
    private readonly sessionRepository: GetSessionUseCaseRepositoryInterface
  ) {}

  async validate(
    request: BuyTicketUseCaseRequest
  ): Promise<string | null> {
    if (!request.sessionId) {
      return "A sessão é obrigatória";
    }

    if (!request.customerId) {
      return "O cliente é obrigatório";
    }

    if (!request.seatNumber?.trim()) {
      return "O número do assento é obrigatório";
    }

    const session = await this.sessionRepository.getSession(
      request.sessionId
    );

    if (!session) {
      return "Sessão não encontrada";
    }

    if (session.seatsAvailable <= 0) {
      return "Sessão esgotada";
    }

    return null;
  }
}

export { BuyTicketValidateImpl };