import { randomUUID } from 'crypto';

import { Session } from '../../../domain/entity/session';

import {
    CreateSessionUseCaseRepository,
    GetSessionUseCaseRepository
} from './session_repository';
import { createMovieAndRoom } from './test_helpers';

(async () => {
    const createSessionRepository = new CreateSessionUseCaseRepository();
    const getSessionRepository = new GetSessionUseCaseRepository();

    const { movie, room } = await createMovieAndRoom();

    const session = new Session(
        randomUUID(),
        movie.id,
        room.id,
        new Date(),
        35.50,
        80
    );

    console.log('Criando sessão...');
    const createdSession = await createSessionRepository.createSession(session);
    console.log(createdSession);

    console.log('\nBuscando sessão...');
    const foundSession = await getSessionRepository.getSession(createdSession.id);
    console.log(foundSession);
})();
