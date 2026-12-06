import express from "express"
const corridaApiRouter = express.Router()
import { fileURLToPath } from "url";
import path from "path"
import {finalizarCorrida, buscarPorId, buscarCorridasUsuario, ListarParticipantesCorrida, criarCorrida} from "../controllers/corridaController.js"
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
    
corridaApiRouter.get("/", buscarCorridasUsuario)

// corridaApiRouter.get("/:id", buscarPorId) precisaria fazer um negoico mais elaborado

corridaApiRouter.post("/", criarCorrida)
corridaApiRouter.get("/participants", ListarParticipantesCorrida)
corridaApiRouter.patch("/:id/finish", finalizarCorrida)

export default corridaApiRouter;