import { GetRoomUseCaseRepositoryInterface } from "../repository/roomRepositoryInterface";
import { CreateSessionUseCaseRepositoryInterface } from "../repository/sessionRepositoryInterface";
import { CreateSessionValidate } from "../validate/create_Session_Validate";

interface CreateSessionUseCaseCommon
  extends CreateSessionUseCaseRepositoryInterface,
    GetRoomUseCaseRepositoryInterface,
    CreateSessionValidate {
  generateUuid(): string;
}

export { CreateSessionUseCaseCommon };
