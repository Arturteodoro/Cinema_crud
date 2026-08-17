import { Customer } from "../../entity/customer";

class CreateCustomerUseCaseRequest {
  constructor(
    public name: string,
    public email: string,
  ) {}
}
// trocar as interrogaçõoes -> customer || null. esse opicional não dá erro, ele fica falntndo passar algum dado que pode quebrar  o código.
// sempre bom tipar em null ou no valor que queremos.
class CreateCustomerUseCaseResponse {
  constructor(
    public customer?: Customer,
    public error?: string,
  ) {}
}

export { CreateCustomerUseCaseRequest, CreateCustomerUseCaseResponse };
