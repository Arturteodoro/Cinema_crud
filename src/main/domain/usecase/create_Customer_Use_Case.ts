import { randomUUID } from "crypto";
import { Customer } from "../entity/customer";
import {
  CreateCustomerUseCaseRequest,
  CreateCustomerUseCaseResponse,
} from "./UCIO/createCustomer";
import {
  CreateCustomerUseCaseRepositoryInterface,
  GetCustomerByEmailUseCaseRepositoryInterface,
} from "./repository/customerRepositoryInterface";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

class CreateCustomerUseCase {
  constructor(
    private readonly createCustomerRepository: CreateCustomerUseCaseRepositoryInterface,
    private readonly getCustomerByEmailRepository: GetCustomerByEmailUseCaseRepositoryInterface,
  ) {}

  async execute(
    request: CreateCustomerUseCaseRequest,
  ): Promise<CreateCustomerUseCaseResponse> {
    try {
      // 1. Validação dos dados de entrada (input validation)
      if (!request.name || request.name.trim().length === 0) {
        return new CreateCustomerUseCaseResponse(
          undefined,
          "O nome do cliente é obrigatório",
        );
      }

      if (!request.email || request.email.trim().length === 0) {
        return new CreateCustomerUseCaseResponse(
          undefined,
          "O e-mail do cliente é obrigatório",
        );
      }

      if (!EMAIL_REGEX.test(request.email)) {
        return new CreateCustomerUseCaseResponse(
          undefined,
          "O e-mail informado é inválido",
        );
      }

      // 2. Regra de negócio: verificar duplicidade de e-mail no domínio
      const existingCustomer =
        await this.getCustomerByEmailRepository.getCustomerByEmail(
          request.email.trim(),
        );

      if (existingCustomer) {
        return new CreateCustomerUseCaseResponse(
          undefined,
          "Já existe um cliente cadastrado com este e-mail",
        );
      }

      // 3. Criação da entidade de domínio
      const customer = new Customer(
        randomUUID(),
        request.name.trim(),
        request.email.trim(),
      );

      // 4. Persistência através do repositório
      const savedCustomer =
        await this.createCustomerRepository.createCustomer(customer);

      return new CreateCustomerUseCaseResponse(savedCustomer);
    } catch (error) {
      console.error(error);

      return new CreateCustomerUseCaseResponse(
        undefined,
        "Erro interno do servidor",
      );
    }
  }
}

export { CreateCustomerUseCase };
