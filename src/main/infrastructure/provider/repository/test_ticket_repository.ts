import { randomUUID } from 'crypto';

import { Ticket } from '../../../domain/entity/ticket';

import {
    CreateTicketUseCaseRepository,
    GetTicketsUseCaseRepository,
    IsSeatTakenUseCaseRepository
} from './ticket_repository';
import { createSessionAndCustomer } from './test_helpers';

(async () => {
    const createTicketRepository = new CreateTicketUseCaseRepository();
    const getTicketsRepository = new GetTicketsUseCaseRepository();
    const isSeatTakenRepository = new IsSeatTakenUseCaseRepository();

    const { session, customer } = await createSessionAndCustomer();

    const ticket = new Ticket(
        randomUUID(),
        session.id,
        customer.id,
        'A1'
    );

    console.log('Criando ticket...');
    const createdTicket = await createTicketRepository.createTicket(ticket);
    console.log(createdTicket);

    console.log('\nBuscando tickets da sessão...');
    const ticketsDaSessao = await getTicketsRepository.getTickets(session.id);
    console.log(ticketsDaSessao);

    console.log('\nVerificando se o assento A1 está ocupado...');
    const assentoOcupado = await isSeatTakenRepository.isSeatTaken(session.id, 'A1');
    console.log(assentoOcupado);

    console.log('\nVerificando se o assento B2 está ocupado...');
    const assentoLivre = await isSeatTakenRepository.isSeatTaken(session.id, 'B2');
    console.log(assentoLivre);
})();
