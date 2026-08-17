import { randomUUID } from "crypto";
import { Movie } from "../entity/movie";
import {
  CreateMovieUseCaseRequest,
  CreateMovieUseCaseResponse,
} from "./UCIO/createMovie";
import { CreateMovieUseCaseRepositoryInterface } from "./repository/movieRepositoryInterface";

const VALID_AGE_RATINGS = ["L", "10", "12", "14", "16", "18"];

class CreateMovieUseCase {
  constructor(
    private readonly createMovieRepository: CreateMovieUseCaseRepositoryInterface,
  ) {}

  async execute(
    request: CreateMovieUseCaseRequest,
  ): Promise<CreateMovieUseCaseResponse> {
    try {
      // 1. Validação dos dados de entrada
      if (!request.title || request.title.trim().length === 0) {
        return new CreateMovieUseCaseResponse(
          undefined,
          "O título do filme é obrigatório",
        );
      }

      if (request.title.trim().length > 150) {
        return new CreateMovieUseCaseResponse(
          undefined,
          "O título do filme deve ter no máximo 150 caracteres",
        );
      }

      if (!request.durationMinutes || request.durationMinutes <= 0) {
        return new CreateMovieUseCaseResponse(
          undefined,
          "A duração do filme deve ser maior que zero",
        );
      }

      if (request.durationMinutes > 600) {
        return new CreateMovieUseCaseResponse(
          undefined,
          "A duração do filme parece inválida (máximo 600 minutos)",
        );
      }

      if (!request.genre || request.genre.trim().length === 0) {
        return new CreateMovieUseCaseResponse(
          undefined,
          "O gênero do filme é obrigatório",
        );
      }

      if (!request.ageRating) {
        return new CreateMovieUseCaseResponse(
          undefined,
          "A classificação indicativa é obrigatória",
        );
      }

      if (!VALID_AGE_RATINGS.includes(request.ageRating)) {
        return new CreateMovieUseCaseResponse(
          undefined,
          `Classificação indicativa inválida. Use uma de: ${VALID_AGE_RATINGS.join(", ")}`,
        );
      }

      // 2. Instanciação da Entidade de Domínio
      const movie = new Movie(
        randomUUID(),
        request.title.trim(),
        request.durationMinutes,
        request.genre.trim(),
        request.ageRating,
      );

      // 3. Persistência
      const savedMovie = await this.createMovieRepository.createMovie(movie);

      return new CreateMovieUseCaseResponse(savedMovie);
    } catch (error) {
      console.error(error);

      return new CreateMovieUseCaseResponse(
        undefined,
        "Erro interno do servidor",
      );
    }
  }
}

export { CreateMovieUseCase };
