// Aqui fica o acesso real ao banco (TypeORM) para Room.
// O provider so importa essas funcoes, sem saber que por baixo tem TypeORM/Postgres.

import { Room } from "../../../../domain/entity/room";
import { AppDataSource } from "./config/postgres_data_source";
import { RoomModel } from "./model/room_model";
import { RoomTransformer } from "./transformer/room_transformer";

async function createRoom(room: Room): Promise<Room> {
  const repo = AppDataSource.getRepository(RoomModel);
  const model = RoomTransformer.toModel(room);
  const saved = await repo.save(model);
  return RoomTransformer.toEntity(saved);
}

async function getRoom(id: string): Promise<Room | null> {
  const repo = AppDataSource.getRepository(RoomModel);
  const found = await repo.findOneBy({ id });
  return found ? RoomTransformer.toEntity(found) : null;
}

export { createRoom, getRoom };
