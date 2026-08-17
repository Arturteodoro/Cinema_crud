import { Movie } from '../../../domain/entity/movie';
import {
  CreateMovieUseCaseRepositoryInterface,
  GetMovieUseCaseRepositoryInterface
} from '../../../domain/usecase/repository/movieRepositoryInterface';
import { createMovie, getMovie } from '../../internal/database/postgresql/movie';

class CreateMovieUseCaseRepository
  implements CreateMovieUseCaseRepositoryInterface {
  async createMovie(movie: Movie): Promise<Movie> {
    return createMovie(movie);
  }
}

class GetMovieUseCaseRepository
  implements GetMovieUseCaseRepositoryInterface {
  async getMovie(id: string): Promise<Movie | null> {
    return getMovie(id);
  }
}

export {
  CreateMovieUseCaseRepository,
  GetMovieUseCaseRepository
};
