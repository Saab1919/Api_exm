import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/database.js";

// IMPORTAR RUTAS AQUÍ
import servicioRoutes from "./infraestructura/routers/ServicioRouters.js";

const app = express();

app.use(cors());
app.use(express.json());

// CONFIGURAR RUTAS AQUÍ
app.use("/servicios", servicioRoutes);

connectDB();

export default app;