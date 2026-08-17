import { CreateRoomUseCaseRepositoryInterface } from "../repository/roomRepositoryInterface";
import { CreateRoomValidate } from "../validate/create_Room_Validate";

interface CreateRoomUseCaseCommon
  extends CreateRoomUseCaseRepositoryInterface,
    CreateRoomValidate {
  generateUuid(): string;
}

export { CreateRoomUseCaseCommon };
