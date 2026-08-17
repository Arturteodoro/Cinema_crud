import { BuyTicketUseCaseCommon } from "./common/buy_ticket_use_case_common";
import { Ticket } from "../entity/ticket";
import { BuyTicketUseCaseRequest, BuyTicketUseCaseResponse } from "./UCIO/buyTicket";

class BuyTicketUseCase {
  constructor(
    private common: BuyTicketUseCaseCommon
  ) {}

  async execute(request: BuyTicketUseCaseRequest): Promise<BuyTicketUseCaseResponse> {
    try {
      const errorMessage = await this.common.validate(request);

      if (errorMessage) {
        return new BuyTicketUseCaseResponse(undefined, errorMessage);
      }

      const session = await this.common.getSession(
        request.sessionId
      );

      const seatTaken = await this.common.isSeatTaken(
        request.sessionId,
        request.seatNumber
      );

      if (seatTaken) {
        return new BuyTicketUseCaseResponse(undefined, "Assento já ocupado");
      }

      const ticket = new Ticket(
        this.common.generateUuid(),
        request.sessionId,
        request.customerId,
        request.seatNumber
      );

      const savedTicket =
        await this.common.createTicket(ticket);

      await this.common.updateSeatsAvailable(
        session!.id,
        session!.seatsAvailable - 1
      );

      return new BuyTicketUseCaseResponse(savedTicket);
    } catch (error) {
      console.error(error);

      return new BuyTicketUseCaseResponse(
        undefined,
        "Erro interno do servidor"
      );
    }
  }
}

export { BuyTicketUseCase };
