import { Session } from '../../../../../domain/entity/session';
import { SessionModel } from '../model/session_model';

class SessionTransformer {
    static toEntity(model: SessionModel): Session {
        return new Session(
            model.id,
            model.movieId,
            model.roomId,
            model.startTime,
            model.price,
            model.seatsAvailable
        );
    }

    static toModel(session: Session): Partial<SessionModel> {
        return new SessionModel(
            session.id,
            session.movieId,
            session.roomId,
            session.startTime,
            session.price,
            session.seatsAvailable
        );
    }
}

export { SessionTransformer };