// Aqui fica o acesso real ao banco (TypeORM) para Customer.
// O provider so importa essas funcoes, sem saber que por baixo tem TypeORM/Postgres.

import { Customer } from '../../../../domain/entity/customer';
import { AppDataSource } from './config/postgres_data_source';
import { CustomerModel } from './model/customer_model';
import { CustomerTransformer } from './transformer/customer_transformer';

async function createCustomer(customer: Customer): Promise<Customer> {
  const repo = AppDataSource.getRepository(CustomerModel);
  const model = CustomerTransformer.toModel(customer);
  const saved = await repo.save(model);
  return await CustomerTransformer.toEntity(saved);
}

async function getCustomerByEmail(email: string): Promise<Customer | null> {
  const repo = AppDataSource.getRepository(CustomerModel);
  const found = await repo.findOneBy({ email });
  return found ? CustomerTransformer.toEntity(found) : null;
}

export { createCustomer, getCustomerByEmail };
