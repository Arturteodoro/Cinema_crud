// Aqui fica o acesso real ao banco (TypeORM) para Movie.
// O provider so importa essas funcoes, sem saber que por baixo tem TypeORM/Postgres.

import { Movie } from "../../../../domain/entity/movie";
import { AppDataSource } from "./config/postgres_data_source";
import { MovieModel } from "./model/movie_model";
import { MovieTransformer } from "./transformer/movie_transformer";

async function createMovie(movie: Movie): Promise<Movie> {
  const repo = AppDataSource.getRepository(MovieModel);
  const model = MovieTransformer.toModel(movie);
  const saved = await repo.save(model);
  return MovieTransformer.toEntity(saved);
}

async function getMovie(id: string): Promise<Movie | null> {
  const repo = AppDataSource.getRepository(MovieModel);
  const found = await repo.findOneBy({ id });
  return found ? MovieTransformer.toEntity(found) : null;
}

export { createMovie, getMovie };
