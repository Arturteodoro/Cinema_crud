import { CreateMovieValidate } from '../../../domain/usecase/validate/create_Movie_Validate';
import { CreateMovieUseCaseRequest } from '../../../domain/usecase/UCIO/createMovie';

const VALID_AGE_RATINGS = ['L', '10', '12', '14', '16', '18'];

class CreateMovieValidateImpl implements CreateMovieValidate {
  validate(request: CreateMovieUseCaseRequest): string | null {
    if (!request.title || request.title.trim().length === 0) {
      return 'O título do filme é obrigatório';
    }

    if (request.title.length > 150) {
      return 'O título do filme deve ter no máximo 150 caracteres';
    }

    if (!request.durationMinutes || request.durationMinutes <= 0) {
      return 'A duração do filme deve ser maior que zero';
    }

    if (request.durationMinutes > 600) {
      return 'A duração do filme parece inválida (máximo 600 minutos)';
    }

    if (!request.genre || request.genre.trim().length === 0) {
      return 'O gênero do filme é obrigatório';
    }

    if (!request.ageRating) {
      return 'A classificação indicativa é obrigatória';
    }

    if (!VALID_AGE_RATINGS.includes(request.ageRating)) {
      return `Classificação indicativa inválida. Use uma de: ${VALID_AGE_RATINGS.join(', ')}`;
    }

    return null;
  }
}

export { CreateMovieValidateImpl };
