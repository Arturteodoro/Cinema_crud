import { CreateCustomerUseCaseRepositoryInterface } from "../repository/customerRepositoryInterface";
import { CreateCustomerValidateInterface } from "../validate/create_Customer_Validate";

interface CreateCustomerUseCaseCommon
  extends CreateCustomerUseCaseRepositoryInterface,
    CreateCustomerValidateInterface {
  generateUuid(): string;
}

export { CreateCustomerUseCaseCommon };
