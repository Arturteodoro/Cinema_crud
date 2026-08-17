import { Ticket } from "../../../domain/entity/ticket";
import {
  CreateTicketUseCaseRepositoryInterface,
  GetTicketsUseCaseRepositoryInterface,
  IsSeatTakenUseCaseRepositoryInterface,
} from "../../../domain/usecase/repository/ticketRepositoryInterface";
import {
  createTicket,
  getTickets,
  isSeatTaken,
} from "../../internal/database/postgresql/ticket";

class CreateTicketUseCaseRepository implements CreateTicketUseCaseRepositoryInterface {
  async createTicket(ticket: Ticket): Promise<Ticket> {
    return createTicket(ticket);
  }
}

class GetTicketsUseCaseRepository implements GetTicketsUseCaseRepositoryInterface {
  async getTickets(sessionId: string): Promise<Ticket[]> {
    return getTickets(sessionId);
  }
}

class IsSeatTakenUseCaseRepository implements IsSeatTakenUseCaseRepositoryInterface {
  async isSeatTaken(sessionId: string, seatNumber: string): Promise<boolean> {
    return isSeatTaken(sessionId, seatNumber);
  }
}

export {
  CreateTicketUseCaseRepository,
  GetTicketsUseCaseRepository,
  IsSeatTakenUseCaseRepository,
};
