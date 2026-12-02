import express from "express"
import { atualizarDados, buscarPorId, excluirUsuario, CarrosUsuario } from "../controllers/usuarioController.js"
const usuarioApiRouter = express.Router()
usuarioApiRouter.get("/:id", buscarPorId)
usuarioApiRouter.get("/:id/veiculos", CarrosUsuario)
usuarioApiRouter.put("/:id", atualizarDados)
usuarioApiRouter.patch("/:id", atualizarDados)
usuarioApiRouter.delete("/:id", excluirUsuario)
export default usuarioApiRouter
