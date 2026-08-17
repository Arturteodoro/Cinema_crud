import { GetSessionUseCaseRepositoryInterface, UpdateSeatsAvailableUseCaseRepositoryInterface
} from "../repository/sessionRepositoryInterface";
import {
  CreateTicketUseCaseRepositoryInterface,
  IsSeatTakenUseCaseRepositoryInterface
} from "../repository/ticketRepositoryInterface";
import { BuyTicketValidate } from "../validate/buy_Ticket_Validate";

interface BuyTicketUseCaseCommon
  extends GetSessionUseCaseRepositoryInterface,
    UpdateSeatsAvailableUseCaseRepositoryInterface,
    CreateTicketUseCaseRepositoryInterface,
    IsSeatTakenUseCaseRepositoryInterface,
    BuyTicketValidate {
  generateUuid(): string;
}

export { BuyTicketUseCaseCommon };
 