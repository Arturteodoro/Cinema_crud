import { Customer } from '../../../domain/entity/customer';
import {
  CreateCustomerUseCaseRepositoryInterface,
  GetCustomerByEmailUseCaseRepositoryInterface
} from '../../../domain/usecase/repository/customerRepositoryInterface';
import { createCustomer, getCustomerByEmail } from '../../internal/database/postgresql/customer';

class CreateCustomerUseCaseRepository
  implements CreateCustomerUseCaseRepositoryInterface {
  async createCustomer(customer: Customer): Promise<Customer> {
    return await createCustomer(customer);
  }
}

class GetCustomerByEmailUseCaseRepository
  implements GetCustomerByEmailUseCaseRepositoryInterface {
  async getCustomerByEmail(email: string): Promise<Customer | null> {
    return await getCustomerByEmail(email);
  }
}

export {
  CreateCustomerUseCaseRepository,
  GetCustomerByEmailUseCaseRepository
};
