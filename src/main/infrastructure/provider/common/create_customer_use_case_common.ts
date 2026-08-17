import { Customer } from "../../../domain/entity/customer";
import { CreateCustomerUseCaseRequest } from "../../../domain/usecase/UCIO/createCustomer";
import { CreateCustomerUseCaseCommon } from "../../../domain/usecase/common/create_customer_use_case_common";
import {
  CreateCustomerUseCaseRepository,
  GetCustomerByEmailUseCaseRepository
} from "../repository/customer_repository";
import { CreateCustomerValidateImpl } from "../validate/create_Customer_Validate";
import { UuidGenerator } from "./uuid_generator";

class CreateCustomerUseCaseCommonImpl implements CreateCustomerUseCaseCommon {
  private readonly createCustomerRepository = new CreateCustomerUseCaseRepository();
  private readonly validateImpl = new CreateCustomerValidateImpl(
    new GetCustomerByEmailUseCaseRepository()
  );
  private readonly uuidGenerator = new UuidGenerator();

  createCustomer(customer: Customer): Promise<Customer> {
    return this.createCustomerRepository.createCustomer(customer);
  }

  validate(request: CreateCustomerUseCaseRequest): Promise<string | null> {
    return this.validateImpl.validate(request);
  }

  generateUuid(): string {
    return this.uuidGenerator.generateUuid();
  }
}

export { CreateCustomerUseCaseCommonImpl };
