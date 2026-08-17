import { randomUUID } from 'crypto';
import { Movie } from '../../../domain/entity/movie';
import {
  CreateMovieUseCaseRepository,
  GetMovieUseCaseRepository
} from './movie_repository';

async function main() {
  const createMovieRepository = new CreateMovieUseCaseRepository();
  const getMovieRepository = new GetMovieUseCaseRepository();

  const movie = new Movie(
    randomUUID(),
    'Duna',
    155,
    'Ficção Científica',
    '14'
  );

  const createdMovie = await createMovieRepository.createMovie(movie);
  console.log('Filme criado:', createdMovie);

  const foundMovie = await getMovieRepository.getMovie(createdMovie.id);
  console.log('Filme encontrado:', foundMovie);
}

main();
