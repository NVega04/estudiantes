import { Router } from "express";
import { listar_estudiantes, buscar_estudiantes, registrar_estudiante, buscar_estudiante_por_id, buscar_estudiantes_por_carrera } from "../controllers/estudiante.controller.js";

const router = Router();

router.get("/listar", listar_estudiantes);

router.get("/buscar/:nombre", buscar_estudiantes);

router.post("/registrar", registrar_estudiante);

router.get("/:id", buscar_estudiante_por_id);

router.get("/carrera/:carrera", buscar_estudiantes_por_carrera);

export default router;
