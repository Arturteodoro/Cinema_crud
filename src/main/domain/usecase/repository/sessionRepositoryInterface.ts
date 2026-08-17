import { Session } from "../../entity/session";

interface CreateSessionUseCaseRepositoryInterface {
  createSession(session: Session): Promise<Session>;
}

interface GetSessionUseCaseRepositoryInterface {
  getSession(id: string): Promise<Session | null>;
}

interface UpdateSeatsAvailableUseCaseRepositoryInterface {
  updateSeatsAvailable(id: string, seatsAvailable: number): Promise<void>;
}

export {
  CreateSessionUseCaseRepositoryInterface,
  GetSessionUseCaseRepositoryInterface,
  UpdateSeatsAvailableUseCaseRepositoryInterface,
};
