// Aqui irei converter o TicketModel para Ticket e vice-versa

import { Ticket } from "../../../../../domain/entity/ticket";
import { TicketModel } from "../model/ticket_model";

class TicketTransformer {
  static toEntity(model: TicketModel): Ticket {
    return new Ticket(
      model.id,
      model.sessionId,
      model.customerId,
      model.seatNumber,
      model.purchasedAt,
    );
  }

  static toModel(entity: Ticket): Partial<TicketModel> {
    return new TicketModel(
      entity.id,
      entity.customerId,
      entity.sessionId,
      entity.seatNumber,
      entity.purchasedAt,
    );
  }
}

export { TicketTransformer };
