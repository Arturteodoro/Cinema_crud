import { RoomTransformer } from "./room_transformer";
import { RoomModel } from "../model/room_model";

// Simula um retorno do banco
const fakeModel: RoomModel = {
  id: "123e4567-e89b-12d3-a456-426614174000",
  name: "Sala 1",
  capacity: 50,
};

// Testa toEntity
const room = RoomTransformer.toEntity(fakeModel);
console.log("Entity gerada:", room);

// Testa toModel
const modelParaInsert = RoomTransformer.toModel(room);
console.log("Model para insert:", modelParaInsert);
