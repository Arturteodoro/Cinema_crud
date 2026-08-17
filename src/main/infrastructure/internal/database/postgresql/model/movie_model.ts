import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from "typeorm";

@Entity("movies")
class MovieModel {
  @PrimaryGeneratedColumn("uuid", { name: "id" })
  id!: string;

  @Column({ name: "title", type: "varchar", length: 255, nullable: false })
  title!: string;

  @Column({ name: "genre", type: "varchar", length: 100, nullable: false })
  genre!: string;

  @Column({ name: "duration_minutes", type: "integer", nullable: false })
  durationMinutes!: number;

  @Column({ name: "age_rating", type: "varchar", length: 10, nullable: false })
  ageRating!: string;

  @CreateDateColumn({
    name: "created_at",
    type: "timestamp",
    default: () => "CURRENT_TIMESTAMP",
  })
  createdAt!: Date;

  constructor(
    id: string,
    title: string,
    genre: string,
    durationMinutes: number,
    ageRating: string,
    createdAt: Date,
  ) {
    this.id = id;
    this.title = title;
    this.genre = genre;
    this.durationMinutes = durationMinutes;
    this.ageRating = ageRating;
    this.createdAt = createdAt;
  }
}

export { MovieModel };
