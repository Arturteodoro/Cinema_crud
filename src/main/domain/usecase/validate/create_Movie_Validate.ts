import { CreateMovieUseCaseRequest } from "../UCIO/createMovie";

interface CreateMovieValidate {
  validate(request: CreateMovieUseCaseRequest): string | null;
}

export { CreateMovieValidate };