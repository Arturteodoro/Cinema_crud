import { Router } from "express";
import { TicketController } from "../controller/buy_ticket_controller";

const ticketRouter = Router();
const ticketController = new TicketController();

ticketRouter.post(
    "/",
    ticketController.buyTicket.bind(ticketController)
);

export { ticketRouter }; 