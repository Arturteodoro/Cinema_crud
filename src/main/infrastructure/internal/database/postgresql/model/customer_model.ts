import { Entity, Column, CreateDateColumn, PrimaryColumn } from "typeorm";
// Normalmente utizamos apenas Collumn, apenas o utilizamos como um ORM de entrada e saída do banco. tudo nós gerenciamos.
// Não rodamos migrations, não gerenciamos o banco, apenas utilizamos para mapear os dados do banco para a nossa aplicação.
@Entity("customers")
class CustomerModel {
  @PrimaryColumn("uuid", { name: "id" })
  id!: string;

  @Column({ name: "name", type: "varchar", length: 255, nullable: false })
  name!: string;

  @Column({
    name: "email",
    type: "varchar",
    length: 255,
    nullable: false,
    unique: true,
  })
  email!: string;

  @CreateDateColumn({
    name: "created_at",
    type: "timestamp",
    default: () => "CURRENT_TIMESTAMP",
  })
  createdAt!: Date;

  constructor(id: string, name: string, email: string, createdAt: Date) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.createdAt = createdAt;
  }
}

export { CustomerModel };
