import { CreateCustomerValidateInterface } from "../../../domain/usecase/validate/create_Customer_Validate";
import { CreateCustomerUseCaseRequest } from "../../../domain/usecase/UCIO/createCustomer";
import { GetCustomerByEmailUseCaseRepositoryInterface } from "../../../domain/usecase/repository/customerRepositoryInterface";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

class CreateCustomerValidateImpl implements CreateCustomerValidateInterface {
  constructor(
    private customerRepository: GetCustomerByEmailUseCaseRepositoryInterface
  ) {}

  async validate(
    request: CreateCustomerUseCaseRequest
  ): Promise<string | null> {
    if (!request.name || request.name.trim().length === 0) {
      return "O nome do cliente é obrigatório";
    }

    if (!request.email || request.email.trim().length === 0) {
      return "O e-mail do cliente é obrigatório";
    }

    if (!EMAIL_REGEX.test(request.email)) {
      return "O e-mail informado é inválido";
    }

    const existingCustomer =
      await this.customerRepository.getCustomerByEmail(request.email);

    if (existingCustomer) {
      return "Já existe um cliente cadastrado com este e-mail";
    }

    return null;
  }
}

export { CreateCustomerValidateImpl };
