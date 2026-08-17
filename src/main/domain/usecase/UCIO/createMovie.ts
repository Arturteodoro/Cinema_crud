import { Movie } from "../../entity/movie";

class CreateMovieUseCaseRequest {
  constructor(
    public title: string,
    public durationMinutes: number,
    public genre: string,
    public ageRating: string,
  ) {}
}

class CreateMovieUseCaseResponse {
  constructor(
    public movie?: Movie,
    public error?: string,
  ) {}
}

export { CreateMovieUseCaseRequest, CreateMovieUseCaseResponse };
