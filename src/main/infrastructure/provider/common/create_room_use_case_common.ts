import { Room } from "../../../domain/entity/room";
import { CreateRoomUseCaseRequest } from "../../../domain/usecase/UCIO/createRoom";
import { CreateRoomUseCaseCommon } from "../../../domain/usecase/common/create_room_use_case_common";
import { CreateRoomUseCaseRepository } from "../repository/room_repository";
import { CreateRoomValidateImpl } from "../validate/create_Room_Validate";
import { UuidGenerator } from "./uuid_generator";

class CreateRoomUseCaseCommonImpl implements CreateRoomUseCaseCommon {
  private readonly createRoomRepository = new CreateRoomUseCaseRepository();
  private readonly validateImpl = new CreateRoomValidateImpl();
  private readonly uuidGenerator = new UuidGenerator();

  createRoom(room: Room): Promise<Room> {
    return this.createRoomRepository.createRoom(room);
  }

  validate(request: CreateRoomUseCaseRequest): string | null {
    return this.validateImpl.validate(request);
  }

  generateUuid(): string {
    return this.uuidGenerator.generateUuid();
  }
}

export { CreateRoomUseCaseCommonImpl };
