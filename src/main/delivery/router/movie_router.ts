import { Router } from "express";
import { MovieController } from "../controller/movie_controller";

const movieRouter = Router();
const movieController = new MovieController();

movieRouter.post(
    "/",
    movieController.create.bind(movieController)
);

export { movieRouter };