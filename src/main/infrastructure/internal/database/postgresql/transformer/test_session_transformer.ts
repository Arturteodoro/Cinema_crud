import { randomUUID } from 'crypto';

import { Session } from '../../../../../domain/entity/session';
import { SessionTransformer } from './session_transformer';
import { SessionModel } from '../model/session_model';

const sessionModel: SessionModel = {
    id: randomUUID(),
    movieId: randomUUID(),
    roomId: randomUUID(),
    startTime: new Date(),
    price: 35.5,
    seatsAvailable: 80,
};

console.log('Model -> Entity');
const entity = SessionTransformer.toEntity(sessionModel);
console.log(entity);

console.log('\nEntity -> Model');
const model = SessionTransformer.toModel(entity);
console.log(model);