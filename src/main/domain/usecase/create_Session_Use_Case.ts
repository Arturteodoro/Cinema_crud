import { CreateSessionUseCaseCommon } from "./common/create_session_use_case_common";
import { Session } from "../entity/session";
import {
  CreateSessionUseCaseRequest,
  CreateSessionUseCaseResponse,
} from "./UCIO/createSession";

class CreateSessionUseCase {
  constructor(
    private common: CreateSessionUseCaseCommon
  ) {}

  async execute(
    request: CreateSessionUseCaseRequest
  ): Promise<CreateSessionUseCaseResponse> {
    try {
      const errorMessage = await this.common.validate(request);

      if (errorMessage) {
        return new CreateSessionUseCaseResponse(undefined, errorMessage);
      }

      const room = await this.common.getRoom(request.roomId);

      const session = new Session(
        this.common.generateUuid(),
        request.movieId,
        request.roomId,
        request.startTime,
        request.price,
        room!.capacity
      );

      const savedSession = await this.common.createSession(session);

      return new CreateSessionUseCaseResponse(savedSession);
    } catch (error) {
      console.error(error);

      return new CreateSessionUseCaseResponse(
        undefined,
        "Erro interno do servidor"
      );
    }
  }
}

export { CreateSessionUseCase };
