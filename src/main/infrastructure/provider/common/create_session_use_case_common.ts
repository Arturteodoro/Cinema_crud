import { Room } from "../../../domain/entity/room";
import { Session } from "../../../domain/entity/session";
import { CreateSessionUseCaseRequest } from "../../../domain/usecase/UCIO/createSession";
import { CreateSessionUseCaseCommon } from "../../../domain/usecase/common/create_session_use_case_common";
import { GetMovieUseCaseRepository } from "../repository/movie_repository";
import { GetRoomUseCaseRepository } from "../repository/room_repository";
import { CreateSessionUseCaseRepository } from "../repository/session_repository";
import { CreateSessionValidateImpl } from "../validate/create_Session_Validate";
import { UuidGenerator } from "./uuid_generator";

class CreateSessionUseCaseCommonImpl implements CreateSessionUseCaseCommon {
  private readonly createSessionRepository = new CreateSessionUseCaseRepository();
  private readonly getRoomRepository = new GetRoomUseCaseRepository();
  private readonly validateImpl = new CreateSessionValidateImpl(
    new GetMovieUseCaseRepository(),
    this.getRoomRepository
  );
  private readonly uuidGenerator = new UuidGenerator();

  createSession(session: Session): Promise<Session> {
    return this.createSessionRepository.createSession(session);
  }

  getRoom(id: string): Promise<Room | null> {
    return this.getRoomRepository.getRoom(id);
  }

  validate(request: CreateSessionUseCaseRequest): Promise<string | null> {
    return this.validateImpl.validate(request);
  }

  generateUuid(): string {
    return this.uuidGenerator.generateUuid();
  }
}

export { CreateSessionUseCaseCommonImpl };
