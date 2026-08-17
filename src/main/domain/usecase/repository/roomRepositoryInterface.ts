import { Room } from "../../entity/room";

interface CreateRoomUseCaseRepositoryInterface {
  createRoom(room: Room): Promise<Room>;
}

interface GetRoomUseCaseRepositoryInterface {
  getRoom(id: string): Promise<Room | null>;
}

export {
  CreateRoomUseCaseRepositoryInterface,
  GetRoomUseCaseRepositoryInterface,
};
