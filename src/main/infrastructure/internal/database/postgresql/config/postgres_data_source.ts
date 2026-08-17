// Aqui configuro o DataSource do TypeORM, que substitui o antigo Pool do pg.
// Usa as variáveis de ambiente definidas no .env

import { DataSource } from 'typeorm';
import 'dotenv/config';
import { CustomerModel } from '../model/customer_model';
import { MovieModel } from '../model/movie_model';
import { RoomModel } from '../model/room_model';
import { SessionModel } from '../model/session_model';
import { TicketModel } from '../model/ticket_model';

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [CustomerModel, MovieModel, RoomModel, SessionModel, TicketModel],
  synchronize: false,
});
 
export { AppDataSource };