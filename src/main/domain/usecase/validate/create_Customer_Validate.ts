import { CreateCustomerUseCaseRequest } from "../UCIO/createCustomer";

interface CreateCustomerValidateInterface {
  validate(request: CreateCustomerUseCaseRequest): Promise<string | null>;
}

export { CreateCustomerValidateInterface };