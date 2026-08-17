import { MovieTransformer } from "./movie_transformer";
import { MovieModel } from "../model/movie_model";

// Simula um retorno do banco
const fakeModel: MovieModel = {
  id: "123e4567-e89b-12d3-a456-426614174000",
  title: "Interestelar",
  durationMinutes: 169,
  genre: "Ficção Científica",
  ageRating: "12",
  createdAt: new Date(),
};

// Testa toEntity
const movie = MovieTransformer.toEntity(fakeModel);
console.log("Entity gerada:", movie);

// Testa toModel
const modelParaInsert = MovieTransformer.toModel(movie);
console.log("Model para insert:", modelParaInsert);
