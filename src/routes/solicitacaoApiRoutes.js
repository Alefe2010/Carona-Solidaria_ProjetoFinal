import express from "express"
const solicitacaoApiRouter = express.Router()
import { cadastrarSolicitacao, buscarPorId, buscarRecebidasPorOferta, buscarMinhasSolicitacoes, atualizarDados, excluirSolicitacao, situacaoAceita, situacaoNegada, filtrarSolAceitas} from "../controllers/solicitacaoController.js"

solicitacaoApiRouter.get("/filter", filtrarSolAceitas);
solicitacaoApiRouter.get("/received-requests", buscarRecebidasPorOferta);
solicitacaoApiRouter.post("/create", cadastrarSolicitacao);
solicitacaoApiRouter.get("/my-requests", buscarMinhasSolicitacoes);
solicitacaoApiRouter.get("/:id", buscarPorId);
solicitacaoApiRouter.patch("/:id", atualizarDados);
solicitacaoApiRouter.patch("/:id/accept", situacaoAceita);
solicitacaoApiRouter.patch("/:id/deny", situacaoNegada);
solicitacaoApiRouter.delete("/:id", excluirSolicitacao);

export default solicitacaoApiRouter