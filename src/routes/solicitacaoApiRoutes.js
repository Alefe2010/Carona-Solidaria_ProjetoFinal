import express from "express"
const solicitacaoApiRouter = express.Router()
import {buscarSolicitacoesUsuario, cadastrarSolicitacao, buscarPorId, atualizarDados, excluirSolicitacao, solicitacaoAceita, solicitacaoNegada, filtrarSolAceitasOferta, buscarSolicitacoesOferta, buscarSolicitacoesRecebidas} from "../controllers/solicitacaoController.js"

solicitacaoApiRouter.get("/received", buscarSolicitacoesRecebidas)

solicitacaoApiRouter.get("/my-requests", buscarSolicitacoesUsuario)

solicitacaoApiRouter.get("/oferta/:id", buscarSolicitacoesOferta)

solicitacaoApiRouter.get("/offer/:id/accepts", filtrarSolAceitasOferta)

solicitacaoApiRouter.post("/create", cadastrarSolicitacao)

solicitacaoApiRouter.patch("/:id/accept", solicitacaoAceita)

solicitacaoApiRouter.patch("/:id/negate", solicitacaoNegada)

solicitacaoApiRouter.get("/:id", buscarPorId)

solicitacaoApiRouter.put("/:id", atualizarDados)

solicitacaoApiRouter.patch("/:id", atualizarDados)

solicitacaoApiRouter.delete("/:id", excluirSolicitacao)

export default solicitacaoApiRouter