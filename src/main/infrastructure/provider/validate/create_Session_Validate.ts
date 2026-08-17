import { CreateSessionValidate } from '../../../domain/usecase/validate/create_Session_Validate';
import { CreateSessionUseCaseRequest } from '../../../domain/usecase/UCIO/createSession';
import { GetMovieUseCaseRepositoryInterface } from '../../../domain/usecase/repository/movieRepositoryInterface';
import { GetRoomUseCaseRepositoryInterface } from '../../../domain/usecase/repository/roomRepositoryInterface';

class CreateSessionValidateImpl implements CreateSessionValidate {
  constructor(
    private movieRepository: GetMovieUseCaseRepositoryInterface,
    private roomRepository: GetRoomUseCaseRepositoryInterface
  ) {}

  async validate(request: CreateSessionUseCaseRequest): Promise<string | null> {
    if (!request.movieId) {
      return 'O filme da sessão é obrigatório';
    }

    if (!request.roomId) {
      return 'A sala da sessão é obrigatória';
    }

    if (!request.startTime) {
      return 'O horário da sessão é obrigatório';
    }

    if (request.startTime.getTime() < Date.now()) {
      return 'O horário da sessão não pode ser no passado';
    }

    if (!request.price || request.price <= 0) {
      return 'O preço da sessão deve ser maior que zero';
    }

    const movie = await this.movieRepository.getMovie(request.movieId);

    if (!movie) {
      return 'Filme não encontrado';
    }

    const room = await this.roomRepository.getRoom(request.roomId);

    if (!room) {
      return 'Sala não encontrada';
    }

    return null;
  }
}

export { CreateSessionValidateImpl };
