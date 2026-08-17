import { CreateRoomUseCaseCommon } from "./common/create_room_use_case_common";
import { Room } from "../entity/room";
import {
  CreateRoomUseCaseRequest,
  CreateRoomUseCaseResponse,
} from "./UCIO/createRoom";

class CreateRoomUseCase {
  constructor(
    private common: CreateRoomUseCaseCommon
  ) {}

  async execute(
    request: CreateRoomUseCaseRequest
  ): Promise<CreateRoomUseCaseResponse> {
    try {
      const errorMessage = this.common.validate(request);

      if (errorMessage) {
        return new CreateRoomUseCaseResponse(undefined, errorMessage);
      }

      const room = new Room(
        this.common.generateUuid(),
        request.name,
        request.capacity
      );

      const savedRoom = await this.common.createRoom(room);

      return new CreateRoomUseCaseResponse(savedRoom);
    } catch (error) {
      console.error(error);

      return new CreateRoomUseCaseResponse(
        undefined,
        "Erro interno do servidor"
      );
    }
  }
}

export { CreateRoomUseCase };
