import "reflect-metadata";
import express from "express";
import swaggerUi from "swagger-ui-express";
import { AppDataSource } from "../../infrastructure/internal/database/postgresql/config/postgres_data_source";
import { router } from "../router";
import { swaggerDocument } from "../docs/swagger";

async function bootstrap() {
  try {
    await AppDataSource.initialize();
    console.log("Banco de dados conectado.");

    const app = express();

    app.use(express.json());

    // Documentação Swagger
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
    app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

    app.get("/", (req, res) => {
      res.send(
        "API funcionando! Acesse a documentação Swagger em <a href='/api-docs'>/api-docs</a>",
      );
    });

    app.use(router);

    app.listen(3000, () => {
      console.log("Servidor iniciado na porta 3000");
      console.log("Swagger UI disponível em: http://localhost:3000/api-docs");
    });
  } catch (error) {
    console.error(" Erro ao conectar ao banco:", error);
    process.exit(1);
  }
}

bootstrap();
