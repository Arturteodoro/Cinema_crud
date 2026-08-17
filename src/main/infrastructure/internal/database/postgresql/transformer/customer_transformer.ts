// Aqui irei converter o CustomerModel para CustomerEntity e vice versa

import { Customer } from '../../../../../domain/entity/customer';
import { CustomerModel } from '../model/customer_model';

class CustomerTransformer {
  static toEntity(model: CustomerModel): Customer { // nomeclatura -> toCustomerEntity
    return new Customer( 
      model.id,
      model.name,
      model.email,
      model.createdAt
    );
  }

  static toModel(entity: Customer): Partial<CustomerModel> {
    return new CustomerModel(
      entity.id,
      entity.name,
      entity.email,
      entity.createdAt
    );
  }
}

export { CustomerTransformer };