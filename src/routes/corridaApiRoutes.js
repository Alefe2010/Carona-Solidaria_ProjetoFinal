import express from "express"
const corridaApiRouter = express.Router()
import { fileURLToPath } from "url";
import path from "path"
import {finalizarCorrida, buscarPorId, buscasCorridasUsuario, ListarParticipantesCorrida, criarCorrida} from "../controllers/corridaController.js"
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
    
corridaApiRouter.get("/minhas", buscasCorridasUsuario)

// corridaApiRouter.get("/:id", buscarPorId) precisaria fazer um negoico mais elaborado

corridaApiRouter.post("/", criarCorrida)
corridaApiRouter.post("/:id", criarCorrida)

corridaApiRouter.patch("/:id/finalizar", finalizarCorrida)

export default corridaApiRouter