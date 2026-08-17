import { Session } from "../../../domain/entity/session";
import {
  CreateSessionUseCaseRepositoryInterface,
  GetSessionUseCaseRepositoryInterface,
  UpdateSeatsAvailableUseCaseRepositoryInterface,
} from "../../../domain/usecase/repository/sessionRepositoryInterface";
import {
  createSession,
  getSession,
  updateSeatsAvailable,
} from "../../internal/database/postgresql/session";

class CreateSessionUseCaseRepository implements CreateSessionUseCaseRepositoryInterface {
  async createSession(session: Session): Promise<Session> {
    return createSession(session);
  }
}

class GetSessionUseCaseRepository implements GetSessionUseCaseRepositoryInterface {
  async getSession(id: string): Promise<Session | null> {
    return getSession(id);
  }
}

class UpdateSeatsAvailableUseCaseRepository implements UpdateSeatsAvailableUseCaseRepositoryInterface {
  async updateSeatsAvailable(
    id: string,
    seatsAvailable: number,
  ): Promise<void> {
    return updateSeatsAvailable(id, seatsAvailable);
  }
}

export {
  CreateSessionUseCaseRepository,
  GetSessionUseCaseRepository,
  UpdateSeatsAvailableUseCaseRepository,
};
