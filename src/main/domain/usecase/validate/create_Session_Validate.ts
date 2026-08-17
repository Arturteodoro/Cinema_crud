import { CreateSessionUseCaseRequest } from "../UCIO/createSession";

interface CreateSessionValidate {
  validate(request: CreateSessionUseCaseRequest): Promise<string | null>;
}

export { CreateSessionValidate };