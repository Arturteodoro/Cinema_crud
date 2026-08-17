import { Room } from '../../../domain/entity/room';
import {
  CreateRoomUseCaseRepositoryInterface,
  GetRoomUseCaseRepositoryInterface
} from '../../../domain/usecase/repository/roomRepositoryInterface';
import { createRoom, getRoom } from '../../internal/database/postgresql/room';

class CreateRoomUseCaseRepository
  implements CreateRoomUseCaseRepositoryInterface {
  async createRoom(room: Room): Promise<Room> {
    return createRoom(room);
  }
}

class GetRoomUseCaseRepository
  implements GetRoomUseCaseRepositoryInterface {
  async getRoom(id: string): Promise<Room | null> {
    return getRoom(id);
  }
}

export {
  CreateRoomUseCaseRepository,
  GetRoomUseCaseRepository
};
