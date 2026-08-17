import { Router } from "express";
import { SessionController } from "../controller/session_controller";

const sessionRouter = Router();
const sessionController = new SessionController();

sessionRouter.post(
    "/",
    sessionController.create.bind(sessionController)
);

export { sessionRouter };