import { Room } from "../../entity/room";

class CreateRoomUseCaseRequest {
  constructor(
    public name: string,
    public capacity: number,
  ) {}
}

class CreateRoomUseCaseResponse {
  constructor(
    public room?: Room,
    public error?: string,
  ) {}
}

export { CreateRoomUseCaseRequest, CreateRoomUseCaseResponse };
