import { Customer } from "../../entity/customer";

interface CreateCustomerUseCaseRepositoryInterface {
  createCustomer(customer: Customer): Promise<Customer>;
}

interface GetCustomerByEmailUseCaseRepositoryInterface {
  getCustomerByEmail(email: string): Promise<Customer | null>;
}

export {
  CreateCustomerUseCaseRepositoryInterface,
  GetCustomerByEmailUseCaseRepositoryInterface,
};
