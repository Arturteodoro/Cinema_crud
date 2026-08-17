import { CustomerTransformer } from "./customer_transformer";
import { CustomerModel } from "../model/customer_model";

// Simula um retorno do banco
const fakeModel: CustomerModel = {
  id: "123e4567-e89b-12d3-a456-426614174000",
  name: "João Silva",
  email: "joao@email.com",
  createdAt: new Date(),
};

// Testa toEntity
const customer = CustomerTransformer.toEntity(fakeModel);
console.log("Entity gerada:", customer);

// Testa toModel
const modelParaInsert = CustomerTransformer.toModel(customer);
console.log("Model para insert:", modelParaInsert);
