import { BuyTicketUseCaseRequest } from "../UCIO/buyTicket";

interface BuyTicketValidate {
  validate(request: BuyTicketUseCaseRequest): Promise<string | null>;
}

export { BuyTicketValidate };