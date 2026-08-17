import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from "typeorm";

@Entity("tickets")
class TicketModel {
  @PrimaryGeneratedColumn("uuid", { name: "id" })
  id!: string;

  @Column({ name: "customer_id", type: "uuid", nullable: false })
  customerId!: string;

  @Column({ name: "session_id", type: "uuid", nullable: false })
  sessionId!: string;

  @Column({ name: "seat_number", type: "varchar", length: 10, nullable: false })
  seatNumber!: string;

  @CreateDateColumn({
    name: "purchased_at",
    type: "timestamp",
    default: () => "CURRENT_TIMESTAMP",
  })
  purchasedAt!: Date;

  constructor(
    id: string,
    customerId: string,
    sessionId: string,
    seatNumber: string,
    purchasedAt: Date,
  ) {
    this.id = id;
    this.customerId = customerId;
    this.sessionId = sessionId;
    this.seatNumber = seatNumber;
    this.purchasedAt = purchasedAt;
  }
}

export { TicketModel };
