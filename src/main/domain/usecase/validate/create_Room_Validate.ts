import { CreateRoomUseCaseRequest } from "../UCIO/createRoom";

interface CreateRoomValidate {
  validate(request: CreateRoomUseCaseRequest): string | null;
}

export { CreateRoomValidate };