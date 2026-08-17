import { Movie } from "../../../domain/entity/movie";
import { CreateMovieUseCaseRequest } from "../../../domain/usecase/UCIO/createMovie";
import { CreateMovieUseCaseCommon } from "../../../domain/usecase/common/create_movie_use_case_common";
import { CreateMovieUseCaseRepository } from "../repository/movie_repository";
import { CreateMovieValidateImpl } from "../validate/create_Movie_Validate";
import { UuidGenerator } from "./uuid_generator";

class CreateMovieUseCaseCommonImpl implements CreateMovieUseCaseCommon {
  private readonly createMovieRepository = new CreateMovieUseCaseRepository();
  private readonly validateImpl = new CreateMovieValidateImpl();
  private readonly uuidGenerator = new UuidGenerator();

  createMovie(movie: Movie): Promise<Movie> {
    return this.createMovieRepository.createMovie(movie);
  }

  validate(request: CreateMovieUseCaseRequest): string | null {
    return this.validateImpl.validate(request);
  }

  generateUuid(): string {
    return this.uuidGenerator.generateUuid();
  }
}

export { CreateMovieUseCaseCommonImpl };
