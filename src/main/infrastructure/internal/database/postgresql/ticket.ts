// Aqui fica o acesso real ao banco (TypeORM) para Ticket.
// O provider so importa essas funcoes, sem saber que por baixo tem TypeORM/Postgres.

import { Ticket } from "../../../../domain/entity/ticket";
import { AppDataSource } from "./config/postgres_data_source";
import { TicketModel } from "./model/ticket_model";
import { TicketTransformer } from "./transformer/ticket_transformer";

async function createTicket(ticket: Ticket): Promise<Ticket> {
  const repo = AppDataSource.getRepository(TicketModel);
  const model = TicketTransformer.toModel(ticket);
  const saved = await repo.save(model);
  return TicketTransformer.toEntity(saved);
}

async function getTickets(sessionId: string): Promise<Ticket[]> {
  const repo = AppDataSource.getRepository(TicketModel);
  const found = await repo.findBy({ sessionId });
  return found.map((row) => TicketTransformer.toEntity(row));
}

async function isSeatTaken(
  sessionId: string,
  seatNumber: string,
): Promise<boolean> {
  const repo = AppDataSource.getRepository(TicketModel);
  const count = await repo.countBy({ sessionId, seatNumber });
  return count > 0;
}

export { createTicket, getTickets, isSeatTaken };
