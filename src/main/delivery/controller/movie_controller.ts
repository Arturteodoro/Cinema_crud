import { Request, Response } from "express";
import { CreateMovieUseCase } from "../../domain/usecase/create_Movie_Use_Case";
import { CreateMovieUseCaseRequest } from "../../domain/usecase/UCIO/createMovie";
import { CreateMovieUseCaseCommonImpl } from "../../infrastructure/provider/common/create_movie_use_case_common";

class MovieController {

    async create(req: Request, res: Response) {

        try {

            const common = new CreateMovieUseCaseCommonImpl();
            const createMovieUseCase = new CreateMovieUseCase(common);

            const request =
                new CreateMovieUseCaseRequest(
                    req.body.title,
                    req.body.durationMinutes,
                    req.body.genre,
                    req.body.ageRating
                );

            const response =
                await createMovieUseCase.execute(request);

            if (response.error) {
                return res.status(400).json({
                    error: response.error
                });
            }

            return res.status(201).json({
                movie: response.movie
            });

        } catch (error) {

            console.error(error);

            return res.status(500).json({
                error: "Erro interno do servidor."
            });

        }
    }

}

export { MovieController };
