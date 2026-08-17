import { CreateMovieUseCaseCommon } from "./common/create_movie_use_case_common";
import { Movie } from "../entity/movie";
import {
  CreateMovieUseCaseRequest,
  CreateMovieUseCaseResponse,
} from "./UCIO/createMovie";

class CreateMovieUseCase {
  constructor(
    private common: CreateMovieUseCaseCommon
  ) {}

  async execute(
    request: CreateMovieUseCaseRequest
  ): Promise<CreateMovieUseCaseResponse> {
    try {
      const errorMessage = this.common.validate(request);

      if (errorMessage) {
        return new CreateMovieUseCaseResponse(undefined, errorMessage);
      }

      const movie = new Movie(
        this.common.generateUuid(),
        request.title,
        request.durationMinutes,
        request.genre,
        request.ageRating
      );

      const savedMovie = await this.common.createMovie(movie);

      return new CreateMovieUseCaseResponse(savedMovie);
    } catch (error) {
      console.error(error);

      return new CreateMovieUseCaseResponse(
        undefined,
        "Erro interno do servidor"
      );
    }
  }
}

export { CreateMovieUseCase };
