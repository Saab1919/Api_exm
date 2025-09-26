import { Router } from "express";
import ServicioController from "../controllers/ServicioController.js";

const router = Router();

router.post("/", ServicioController.crear);
router.get("/", ServicioController.obtenerTodos);
router.get("/:id", ServicioController.obtenerPorId);
router.put("/:id", ServicioController.actualizar);
router.delete("/:id", ServicioController.eliminar);

export default router;