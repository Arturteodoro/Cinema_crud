import { randomUUID } from "crypto";
import { Room } from "../entity/room";
import {
  CreateRoomUseCaseRequest,
  CreateRoomUseCaseResponse,
} from "./UCIO/createRoom";
import { CreateRoomUseCaseRepositoryInterface } from "./repository/roomRepositoryInterface";

class CreateRoomUseCase {
  constructor(
    private readonly createRoomRepository: CreateRoomUseCaseRepositoryInterface,
  ) {}

  async execute(
    request: CreateRoomUseCaseRequest,
  ): Promise<CreateRoomUseCaseResponse> {
    try {
      // 1. Validação dos dados de entrada
      if (!request.name || request.name.trim().length === 0) {
        return new CreateRoomUseCaseResponse(
          undefined,
          "O nome da sala é obrigatório",
        );
      }

      if (!request.capacity || request.capacity <= 0) {
        return new CreateRoomUseCaseResponse(
          undefined,
          "A capacidade da sala deve ser maior que zero",
        );
      }

      if (request.capacity > 500) {
        return new CreateRoomUseCaseResponse(
          undefined,
          "A capacidade da sala parece inválida (máximo 500 lugares)",
        );
      }

      // 2. Instanciação da Entidade de Domínio
      const room = new Room(
        randomUUID(),
        request.name.trim(),
        request.capacity,
      );

      // 3. Persistência
      const savedRoom = await this.createRoomRepository.createRoom(room);

      return new CreateRoomUseCaseResponse(savedRoom);
    } catch (error) {
      console.error(error);

      return new CreateRoomUseCaseResponse(
        undefined,
        "Erro interno do servidor",
      );
    }
  }
}

export { CreateRoomUseCase };
