import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity("rooms")
class RoomModel {
  @PrimaryGeneratedColumn("uuid", { name: "id" })
  id!: string;

  @Column({ name: "name", type: "varchar", length: 255, nullable: false })
  name!: string;

  @Column({ name: "capacity", type: "integer", nullable: false })
  capacity!: number;

  constructor(id: string, name: string, capacity: number) {
    this.id = id;
    this.name = name;
    this.capacity = capacity;
  }
}

export { RoomModel };
