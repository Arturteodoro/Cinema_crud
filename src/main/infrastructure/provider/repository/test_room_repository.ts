import { randomUUID } from 'crypto';
import { Room } from '../../../domain/entity/room';
import {
    CreateRoomUseCaseRepository,
    GetRoomUseCaseRepository
} from './room_repository';

(async () => {
    const createRoomRepository = new CreateRoomUseCaseRepository();
    const getRoomRepository = new GetRoomUseCaseRepository();

    const room = new Room(
        randomUUID(),
        'Sala Teste',
        30
    );

    console.log('Criando sala...');
    const createdRoom = await createRoomRepository.createRoom(room);
    console.log(createdRoom);

    console.log('Buscando sala...');
    const foundRoom = await getRoomRepository.getRoom(createdRoom.id);
    console.log(foundRoom);
})();
