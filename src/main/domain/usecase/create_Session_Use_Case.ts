import { randomUUID } from "crypto";
import { Session } from "../entity/session";
import {
  CreateSessionUseCaseRequest,
  CreateSessionUseCaseResponse,
} from "./UCIO/createSession";
import { CreateSessionUseCaseRepositoryInterface } from "./repository/sessionRepositoryInterface";
import { GetMovieUseCaseRepositoryInterface } from "./repository/movieRepositoryInterface";
import { GetRoomUseCaseRepositoryInterface } from "./repository/roomRepositoryInterface";

class CreateSessionUseCase {
  constructor(
    private readonly createSessionRepository: CreateSessionUseCaseRepositoryInterface,
    private readonly getMovieRepository: GetMovieUseCaseRepositoryInterface,
    private readonly getRoomRepository: GetRoomUseCaseRepositoryInterface,
  ) {}

  async execute(
    request: CreateSessionUseCaseRequest,
  ): Promise<CreateSessionUseCaseResponse> {
    try {
      // 1. Validação dos dados de entrada
      if (!request.movieId) {
        return new CreateSessionUseCaseResponse(
          undefined,
          "O filme da sessão é obrigatório",
        );
      }

      if (!request.roomId) {
        return new CreateSessionUseCaseResponse(
          undefined,
          "A sala da sessão é obrigatória",
        );
      }

      if (!request.startTime || isNaN(request.startTime.getTime())) {
        return new CreateSessionUseCaseResponse(
          undefined,
          "O horário da sessão é obrigatório",
        );
      }

      if (request.startTime.getTime() < Date.now()) {
        return new CreateSessionUseCaseResponse(
          undefined,
          "O horário da sessão não pode ser no passado",
        );
      }

      if (!request.price || request.price <= 0) {
        return new CreateSessionUseCaseResponse(
          undefined,
          "O preço da sessão deve ser maior que zero",
        );
      }

      // 2. Regras de negócio: verificar existência do Filme e da Sala
      const movie = await this.getMovieRepository.getMovie(request.movieId);
      if (!movie) {
        return new CreateSessionUseCaseResponse(
          undefined,
          "Filme não encontrado",
        );
      }

      const room = await this.getRoomRepository.getRoom(request.roomId);
      if (!room) {
        return new CreateSessionUseCaseResponse(
          undefined,
          "Sala não encontrada",
        );
      }

      // 3. Instanciação da Entidade com assentos disponíveis iguais à capacidade da sala
      const session = new Session(
        randomUUID(),
        request.movieId,
        request.roomId,
        request.startTime,
        request.price,
        room.capacity,
      );

      // 4. Persistência
      const savedSession =
        await this.createSessionRepository.createSession(session);

      return new CreateSessionUseCaseResponse(savedSession);
    } catch (error) {
      console.error(error);

      return new CreateSessionUseCaseResponse(
        undefined,
        "Erro interno do servidor",
      );
    }
  }
}

export { CreateSessionUseCase };
