import { CreateRoomValidate } from '../../../domain/usecase/validate/create_Room_Validate';
import { CreateRoomUseCaseRequest } from '../../../domain/usecase/UCIO/createRoom';

class CreateRoomValidateImpl implements CreateRoomValidate {
  validate(request: CreateRoomUseCaseRequest): string | null {
    if (!request.name || request.name.trim().length === 0) {
      return 'O nome da sala é obrigatório';
    }

    if (!request.capacity || request.capacity <= 0) {
      return 'A capacidade da sala deve ser maior que zero';
    }

    if (request.capacity > 500) {
      return 'A capacidade da sala parece inválida (máximo 500 lugares)';
    }

    return null;
  }
}

export { CreateRoomValidateImpl };
