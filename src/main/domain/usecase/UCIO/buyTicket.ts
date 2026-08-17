import { Ticket } from "../../entity/ticket";

class BuyTicketUseCaseRequest {
  constructor(
    public sessionId: string,
    public customerId: string,
    public seatNumber: string,
  ) {}
}

class BuyTicketUseCaseResponse {
  constructor(
    public ticket?: Ticket,
    public error?: string,
  ) {}
}

export { BuyTicketUseCaseRequest, BuyTicketUseCaseResponse };
