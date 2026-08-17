import { Session } from "../../../domain/entity/session";
import { Ticket } from "../../../domain/entity/ticket";
import { BuyTicketUseCaseRequest } from "../../../domain/usecase/UCIO/buyTicket";
import { BuyTicketUseCaseCommon } from "../../../domain/usecase/common/buy_ticket_use_case_common";
import {
  GetSessionUseCaseRepository,
  UpdateSeatsAvailableUseCaseRepository
} from "../repository/session_repository";
import {
  CreateTicketUseCaseRepository,
  IsSeatTakenUseCaseRepository
} from "../repository/ticket_repository";
import { BuyTicketValidateImpl } from "../validate/buy_Ticket_Validate";
import { UuidGenerator } from "./uuid_generator";

class BuyTicketUseCaseCommonImpl implements BuyTicketUseCaseCommon {
  private readonly getSessionRepository = new GetSessionUseCaseRepository();
  private readonly updateSeatsRepository = new UpdateSeatsAvailableUseCaseRepository();
  private readonly createTicketRepository = new CreateTicketUseCaseRepository();
  private readonly isSeatTakenRepository = new IsSeatTakenUseCaseRepository();
  private readonly validateImpl = new BuyTicketValidateImpl(this.getSessionRepository);
  private readonly uuidGenerator = new UuidGenerator();

  getSession(id: string): Promise<Session | null> {
    return this.getSessionRepository.getSession(id);
  }

  updateSeatsAvailable(id: string, seatsAvailable: number): Promise<void> {
    return this.updateSeatsRepository.updateSeatsAvailable(id, seatsAvailable);
  }

  createTicket(ticket: Ticket): Promise<Ticket> {
    return this.createTicketRepository.createTicket(ticket);
  }

  isSeatTaken(sessionId: string, seatNumber: string): Promise<boolean> {
    return this.isSeatTakenRepository.isSeatTaken(sessionId, seatNumber);
  }

  validate(request: BuyTicketUseCaseRequest): Promise<string | null> {
    return this.validateImpl.validate(request);
  }

  generateUuid(): string {
    return this.uuidGenerator.generateUuid();
  }
}

export { BuyTicketUseCaseCommonImpl };
