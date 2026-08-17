import { Request, Response } from "express";
import { CreateRoomUseCase } from "../../domain/usecase/create_Room_Use_Case";
import { CreateRoomUseCaseRequest } from "../../domain/usecase/UCIO/createRoom";
import { CreateRoomUseCaseCommonImpl } from "../../infrastructure/provider/common/create_room_use_case_common";

class RoomController {

    async create(req: Request, res: Response) {

        try {

            const common = new CreateRoomUseCaseCommonImpl();
            const createRoomUseCase = new CreateRoomUseCase(common);

            const request =
                new CreateRoomUseCaseRequest(
                    req.body.name,
                    req.body.capacity
                );

            const response =
                await createRoomUseCase.execute(request);

            if (response.error) {
                return res.status(400).json({
                    error: response.error
                });
            }

            return res.status(201).json({
                room: response.room
            });

        } catch (error) {

            console.error(error);

            return res.status(500).json({
                error: "Erro interno do servidor."
            });

        }
    }

}

export { RoomController };
