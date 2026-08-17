import "reflect-metadata";
import express from "express";
import { AppDataSource } from "../../infrastructure/internal/database/postgresql/config/postgres_data_source";
import { router } from "../router";

async function bootstrap() {
    try {
        await AppDataSource.initialize();
        console.log("Banco de dados conectado.");

        const app = express();

        app.use(express.json());
        

        app.get("/", (req, res) => {
        res.send("API funcionando!");
        });

        app.use(router);
        
        app.listen(3000, () => {
        console.log("Servidor iniciado na porta 3000");
        });

    } catch (error) {
        console.error(" Erro ao conectar ao banco:", error);
        process.exit(1);
    }
}

bootstrap();