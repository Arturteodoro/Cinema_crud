import { Request, Response } from "express";
import { CreateSessionUseCase } from "../../domain/usecase/create_Session_Use_Case";
import { CreateSessionUseCaseRequest } from "../../domain/usecase/UCIO/createSession";
import { CreateSessionUseCaseCommonImpl }
    from "../../infrastructure/provider/common/create_session_use_case_common";

class SessionController {

    async create(req: Request, res: Response) {

        try {

            const common = new CreateSessionUseCaseCommonImpl();
            const createSessionUseCase = new CreateSessionUseCase(common);

            const request =
                new CreateSessionUseCaseRequest(
                    req.body.movieId,
                    req.body.roomId,
                    new Date(req.body.startTime),
                    req.body.price
                );

            const response =
                await createSessionUseCase.execute(request);

            if (response.error) {
                return res.status(400).json({
                    error: response.error
                });
            }

            return res.status(201).json({
                session: response.session
            });

        } catch (error) {

            console.error(error);

            return res.status(500).json({
                error: "Erro interno do servidor."
            });

        }

    }

}

export { SessionController };
