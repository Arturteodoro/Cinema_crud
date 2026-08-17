import { CreateCustomerUseCaseCommon } from "./common/create_customer_use_case_common";
import { Customer } from "../entity/customer";
import { CreateCustomerUseCaseRequest, CreateCustomerUseCaseResponse } from "./UCIO/createCustomer";

class CreateCustomerUseCase {
  constructor(
    private common: CreateCustomerUseCaseCommon
  ) {}

  async execute(
    request: CreateCustomerUseCaseRequest
  ): Promise<CreateCustomerUseCaseResponse> {
    try {
      const errorMessage = await this.common.validate(request);

      if (errorMessage) {
        return new CreateCustomerUseCaseResponse(undefined, errorMessage);
      }

      const customer = new Customer(
        this.common.generateUuid(),
        request.name,
        request.email
      ); 

      const savedCustomer =
        await this.common.createCustomer(customer);

      return new CreateCustomerUseCaseResponse(savedCustomer);
    } catch (error) {
      console.error(error);

      return new CreateCustomerUseCaseResponse(
        undefined,
        "Erro interno do servidor"
      );
    }
  }
}

export { CreateCustomerUseCase };
