import { Movie } from "../../entity/movie";

interface CreateMovieUseCaseRepositoryInterface {
  createMovie(movie: Movie): Promise<Movie>;
}

interface GetMovieUseCaseRepositoryInterface {
  getMovie(id: string): Promise<Movie | null>;
}

export {
  CreateMovieUseCaseRepositoryInterface,
  GetMovieUseCaseRepositoryInterface,
};
