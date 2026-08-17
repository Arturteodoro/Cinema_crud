import { Request, Response } from "express";
import { CreateRoomUseCase } from "../../domain/usecase/create_Room_Use_Case";
import { CreateRoomUseCaseRequest } from "../../domain/usecase/UCIO/createRoom";
import { CreateRoomUseCaseRepository } from "../../infrastructure/provider/repository/room_repository";

class RoomController {
  async create(req: Request, res: Response) {
    try {
      const createRoomRepository = new CreateRoomUseCaseRepository();
      const createRoomUseCase = new CreateRoomUseCase(createRoomRepository);

      const request = new CreateRoomUseCaseRequest(
        req.body.name,
        req.body.capacity,
      );

      const response = await createRoomUseCase.execute(request);

      if (response.error) {
        return res.status(400).json({
          error: response.error,
        });
      }

      return res.status(201).json({
        room: response.room,
      });
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        error: "Erro interno do servidor.",
      });
    }
  }
}

export { RoomController };
