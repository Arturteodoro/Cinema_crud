import { Router } from "express";
import { RoomController } from "../controller/room_controller";

const roomRouter = Router();
const roomController = new RoomController();

roomRouter.post(
    "/",
    roomController.create.bind(roomController)
);

export { roomRouter };