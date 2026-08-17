// aqui centraliza a criação de um filme e uma sala para testes, garantindo que ambos sejam criados antes de prosseguir com os testes.

import { randomUUID } from 'crypto';

import { Movie } from '../../../domain/entity/movie';
import { Room } from '../../../domain/entity/room';
import { Session } from '../../../domain/entity/session';
import { Customer } from '../../../domain/entity/customer';

import { CreateMovieUseCaseRepository } from './movie_repository';
import { CreateRoomUseCaseRepository } from './room_repository';
import { CreateSessionUseCaseRepository } from './session_repository';
import { CreateCustomerUseCaseRepository } from './customer_repository';

async function createMovieAndRoom() {
    const createMovieRepository = new CreateMovieUseCaseRepository();
    const createRoomRepository = new CreateRoomUseCaseRepository();

    const movie = await createMovieRepository.createMovie(
        new Movie(
            randomUUID(),
            'Filme Teste',
            120,
            'Ação',
            '16'
        )
    );

    const room = await createRoomRepository.createRoom(
        new Room(
            randomUUID(),
            'Sala Teste',
            80
        )
    );

    return {
        movie,
        room
    };
}

// aqui centraliza a criação de uma sessão (a partir de um filme e uma sala novos)
// e um cliente novo, prontos pra usar num teste de compra de ticket.
async function createSessionAndCustomer() {
    const { movie, room } = await createMovieAndRoom();

    const createSessionRepository = new CreateSessionUseCaseRepository();
    const createCustomerRepository = new CreateCustomerUseCaseRepository();

    const session = await createSessionRepository.createSession(
        new Session(
            randomUUID(),
            movie.id,
            room.id,
            new Date(),
            35.50,
            80
        )
    );

    const customer = await createCustomerRepository.createCustomer(
        new Customer(
            randomUUID(),
            'Cliente Teste',
            `cliente.teste.${randomUUID()}@email.com`
        )
    );

    return {
        session,
        customer
    };
}

export { createMovieAndRoom, createSessionAndCustomer };
