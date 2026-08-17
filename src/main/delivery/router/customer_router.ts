import { Router } from "express";
import { CustomerController } from "../controller/customer_controller";

const customerRouter = Router();

const customerController = new CustomerController();

customerRouter.post("/", customerController.create.bind(customerController));

export { customerRouter };
