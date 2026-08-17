import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity("sessions")
class SessionModel {
  @PrimaryGeneratedColumn("uuid", { name: "id" })
  id!: string;

  @Column({ name: "movie_id", type: "uuid", nullable: false })
  movieId!: string;

  @Column({ name: "room_id", type: "uuid", nullable: false })
  roomId!: string;

  @Column({ name: "start_time", type: "timestamp", nullable: false })
  startTime!: Date;

  @Column({
    name: "price",
    type: "numeric",
    precision: 10,
    scale: 2,
    nullable: false,
  })
  price!: number;

  @Column({ name: "seats_available", type: "integer", nullable: false })
  seatsAvailable!: number;

  constructor(
    id: string,
    movieId: string,
    roomId: string,
    startTime: Date,
    price: number,
    seatsAvailable: number,
  ) {
    this.id = id;
    this.movieId = movieId;
    this.roomId = roomId;
    this.startTime = startTime;
    this.price = price;
    this.seatsAvailable = seatsAvailable;
  }
}

export { SessionModel };
