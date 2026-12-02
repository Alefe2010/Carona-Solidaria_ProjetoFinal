import express from "express"
const pontoApiRouter = express.Router()

import {cadastrarPonto, buscarPorId, buscarPontos, atualizarPonto, excluirPonto} from "../controllers/pontoEncontroController.js"

pontoApiRouter.get("/", buscarPontos)

pontoApiRouter.get("/:id", buscarPorId)

pontoApiRouter.post("/", cadastrarPonto)

pontoApiRouter.post("/create", cadastrarPonto)

pontoApiRouter.put("/:id", atualizarPonto)

pontoApiRouter.patch("/:id", atualizarPonto)

pontoApiRouter.delete("/:id", excluirPonto)

export default pontoApiRouter