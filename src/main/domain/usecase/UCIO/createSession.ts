import { Session } from "../../entity/session";

class CreateSessionUseCaseRequest {
  constructor(
    public movieId: string,
    public roomId: string,
    public startTime: Date,
    public price: number,
  ) {}
}

class CreateSessionUseCaseResponse {
  constructor(
    public session?: Session,
    public error?: string,
  ) {}
}

export { CreateSessionUseCaseRequest, CreateSessionUseCaseResponse };
