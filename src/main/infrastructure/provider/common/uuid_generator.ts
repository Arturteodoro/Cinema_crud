import { randomUUID } from "crypto";

class UuidGenerator {
  generateUuid(): string {
    return randomUUID();
  }
}

export { UuidGenerator };
