import { Request, Response } from "express";
import { BuyTicketUseCase } from "../../domain/usecase/buy_Ticket_Use_Case";
import { BuyTicketUseCaseRequest } from "../../domain/usecase/UCIO/buyTicket";
import {
  CreateTicketUseCaseRepository,
  IsSeatTakenUseCaseRepository,
} from "../../infrastructure/provider/repository/ticket_repository";
import {
  GetSessionUseCaseRepository,
  UpdateSeatsAvailableUseCaseRepository,
} from "../../infrastructure/provider/repository/session_repository";

class TicketController {
  async buyTicket(req: Request, res: Response) {
    try {
      const createTicketRepository = new CreateTicketUseCaseRepository();
      const getSessionRepository = new GetSessionUseCaseRepository();
      const updateSeatsAvailableRepository =
        new UpdateSeatsAvailableUseCaseRepository();
      const isSeatTakenRepository = new IsSeatTakenUseCaseRepository();

      const buyTicketUseCase = new BuyTicketUseCase(
        createTicketRepository,
        getSessionRepository,
        updateSeatsAvailableRepository,
        isSeatTakenRepository,
      );

      const request = new BuyTicketUseCaseRequest(
        req.body.sessionId,
        req.body.customerId,
        req.body.seatNumber,
      );

      const response = await buyTicketUseCase.execute(request);

      if (response.error) {
        return res.status(400).json({
          error: response.error,
        });
      }

      return res.status(201).json({
        ticket: response.ticket,
      });
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        error: "Erro interno do servidor.",
      });
    }
  }
}

export { TicketController };
