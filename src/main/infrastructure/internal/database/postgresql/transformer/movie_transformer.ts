// Aqui irei converter o MovieModel para Movie e vice versa

import { Movie } from "../../../../../domain/entity/movie";
import { MovieModel } from "../model/movie_model";

class MovieTransformer {
  static toEntity(model: MovieModel): Movie {
    return new Movie(
      model.id,
      model.title,
      model.durationMinutes,
      model.genre,
      model.ageRating,
      model.createdAt,
    );
  }

  static toModel(entity: Movie): Partial<MovieModel> {
    return new MovieModel(
      entity.id,
      entity.title,
      entity.genre,
      entity.durationMinutes,
      entity.ageRating,
      entity.createdAt,
    );
  }
}

export { MovieTransformer };
