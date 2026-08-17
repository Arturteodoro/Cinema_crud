// Aqui irei converter o RoomModel para Room e vice-versa

import { Room } from '../../../../../domain/entity/room';
import { RoomModel } from '../model/room_model';

class RoomTransformer {
  static toEntity(model: RoomModel): Room {
    return new Room(
      model.id,
      model.name,
      model.capacity
    );
  }

  static toModel(entity: Room): Partial<RoomModel> {
    return new RoomModel(
      entity.id,
      entity.name,
      entity.capacity
    );
  }
}

export { RoomTransformer };