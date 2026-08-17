// Aqui fica o acesso real ao banco (TypeORM) para Session.
// O provider so importa essas funcoes, sem saber que por baixo tem TypeORM/Postgres.

import { Session } from "../../../../domain/entity/session";
import { AppDataSource } from "./config/postgres_data_source";
import { SessionModel } from "./model/session_model";
import { SessionTransformer } from "./transformer/session_transformer";

async function createSession(session: Session): Promise<Session> {
  const repo = AppDataSource.getRepository(SessionModel);
  const model = SessionTransformer.toModel(session);
  const saved = await repo.save(model);
  return SessionTransformer.toEntity(saved);
}

async function getSession(id: string): Promise<Session | null> {
  const repo = AppDataSource.getRepository(SessionModel);
  const found = await repo.findOneBy({ id });
  return found ? SessionTransformer.toEntity(found) : null;
}

async function updateSeatsAvailable(
  id: string,
  seatsAvailable: number,
): Promise<void> {
  const repo = AppDataSource.getRepository(SessionModel);
  await repo.update({ id }, { seatsAvailable });
}

export { createSession, getSession, updateSeatsAvailable };
