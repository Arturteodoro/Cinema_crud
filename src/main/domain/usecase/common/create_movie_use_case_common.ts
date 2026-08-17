import { CreateMovieUseCaseRepositoryInterface } from "../repository/movieRepositoryInterface";
import { CreateMovieValidate } from "../validate/create_Movie_Validate";

interface CreateMovieUseCaseCommon
  extends CreateMovieUseCaseRepositoryInterface,
    CreateMovieValidate {
  generateUuid(): string;
}

export { CreateMovieUseCaseCommon };
