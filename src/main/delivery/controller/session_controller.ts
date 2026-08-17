import { Request, Response } from "express";
import { CreateSessionUseCase } from "../../domain/usecase/create_Session_Use_Case";
import { CreateSessionUseCaseRequest } from "../../domain/usecase/UCIO/createSession";
import { CreateSessionUseCaseRepository } from "../../infrastructure/provider/repository/session_repository";
import { GetMovieUseCaseRepository } from "../../infrastructure/provider/repository/movie_repository";
import { GetRoomUseCaseRepository } from "../../infrastructure/provider/repository/room_repository";

class SessionController {
  async create(req: Request, res: Response) {
    try {
      const createSessionRepository = new CreateSessionUseCaseRepository();
      const getMovieRepository = new GetMovieUseCaseRepository();
      const getRoomRepository = new GetRoomUseCaseRepository();

      const createSessionUseCase = new CreateSessionUseCase(
        createSessionRepository,
        getMovieRepository,
        getRoomRepository,
      );

      const request = new CreateSessionUseCaseRequest(
        req.body.movieId,
        req.body.roomId,
        new Date(req.body.startTime),
        req.body.price,
      );

      const response = await createSessionUseCase.execute(request);

      if (response.error) {
        return res.status(400).json({
          error: response.error,
        });
      }

      return res.status(201).json({
        session: response.session,
      });
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        error: "Erro interno do servidor.",
      });
    }
  }
}

export { SessionController };
