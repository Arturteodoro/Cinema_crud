import { Request, Response } from "express";
import { CreateCustomerUseCase } from "../../domain/usecase/create_Customer_Use_Case";
import { CreateCustomerUseCaseRequest } from "../../domain/usecase/UCIO/createCustomer";
import {
  CreateCustomerUseCaseRepository,
  GetCustomerByEmailUseCaseRepository,
} from "../../infrastructure/provider/repository/customer_repository";

class CustomerController {
  async create(req: Request, res: Response) {
    try {
      const createCustomerRepository = new CreateCustomerUseCaseRepository();
      const getCustomerByEmailRepository =
        new GetCustomerByEmailUseCaseRepository();

      const createCustomerUseCase = new CreateCustomerUseCase(
        createCustomerRepository,
        getCustomerByEmailRepository,
      );

      const request = new CreateCustomerUseCaseRequest(
        req.body.name,
        req.body.email,
      );

      const response = await createCustomerUseCase.execute(request);

      if (response.error) {
        return res.status(400).json({
          error: response.error,
        });
      }

      return res.status(201).json({
        customer: response.customer,
      });
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        error: "Erro interno do servidor.",
      });
    }
  }
}

export { CustomerController };
