import express from "express"
const solicitacaoApiRouter = express.Router()
import {buscarSolicitacoesUsuario, cadastrarSolicitacao, buscarPorId, atualizarDados, excluirSolicitacao, solicitacaoAceita, solicitacaoNegada, filtrarSolAceitasOferta, buscarSolicitacoesOferta, buscarSolicitacoesRecebidas} from "../controllers/solicitacaoController.js"

solicitacaoApiRouter.get("/minhas-solicitacoes", buscarSolicitacoesUsuario)

solicitacaoApiRouter.get("/received", buscarSolicitacoesRecebidas)

solicitacaoApiRouter.get("/my-requests", buscarSolicitacoesUsuario)

solicitacaoApiRouter.get("/oferta/:id", buscarSolicitacoesOferta)

solicitacaoApiRouter.get("/oferta/:id/aceitas", filtrarSolAceitasOferta)

solicitacaoApiRouter.post("/criar", cadastrarSolicitacao)

solicitacaoApiRouter.patch("/:id/aceitar", solicitacaoAceita)

solicitacaoApiRouter.patch("/:id/negar", solicitacaoNegada)

solicitacaoApiRouter.get("/:id", buscarPorId)

solicitacaoApiRouter.put("/:id", atualizarDados)

solicitacaoApiRouter.patch("/:id", atualizarDados)

solicitacaoApiRouter.delete("/:id", excluirSolicitacao)

export default solicitacaoApiRouter