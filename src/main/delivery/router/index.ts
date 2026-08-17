import { Router } from "express";

import { customerRouter } from "./customer_router";
import { movieRouter } from "./movie_router";
import { roomRouter } from "./room_router";
import { sessionRouter } from "./session_router";
import { ticketRouter } from "./ticket_router";

const router = Router();

router.use("/customer", customerRouter);
router.use("/movie", movieRouter);
router.use("/room", roomRouter);
router.use("/session", sessionRouter);
router.use("/ticket", ticketRouter);

export { router };
