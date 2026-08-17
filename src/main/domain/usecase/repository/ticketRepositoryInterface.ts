import { Ticket } from "../../entity/ticket";

interface CreateTicketUseCaseRepositoryInterface {
  createTicket(ticket: Ticket): Promise<Ticket>;
}

interface GetTicketsUseCaseRepositoryInterface {
  getTickets(sessionId: string): Promise<Ticket[]>;
}

interface IsSeatTakenUseCaseRepositoryInterface {
  isSeatTaken(sessionId: string, seatNumber: string): Promise<boolean>;
}

export {
  CreateTicketUseCaseRepositoryInterface,
  GetTicketsUseCaseRepositoryInterface,
  IsSeatTakenUseCaseRepositoryInterface,
};
