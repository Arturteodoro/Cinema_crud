import { randomUUID } from "crypto";
import { Customer } from "../../../domain/entity/customer";
import {
  CreateCustomerUseCaseRepository,
  GetCustomerByEmailUseCaseRepository,
} from "./customer_repository";

async function main() {
  const createCustomerRepository = new CreateCustomerUseCaseRepository();
  const getCustomerByEmailRepository =
    new GetCustomerByEmailUseCaseRepository();

  const customer = new Customer(
    randomUUID(),
    "Maria Souza",
    "maria.souza@email.com",
  );

  const createdCustomer =
    await createCustomerRepository.createCustomer(customer);
  console.log("Cliente criado:", createdCustomer);

  const foundCustomer = await getCustomerByEmailRepository.getCustomerByEmail(
    createdCustomer.email,
  );
  console.log("Cliente encontrado:", foundCustomer);
}

main();
