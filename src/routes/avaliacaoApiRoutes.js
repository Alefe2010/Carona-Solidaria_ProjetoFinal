import express from "express"
const avaliacaoApiRouter = express.Router()
import { criarAvaliacao, filtrarAvaliacoes, mediaAvaliacoes } from "../controllers/avaliacaoController.js";


avaliacaoApiRouter.get("/", filtrarAvaliacoes);
avaliacaoApiRouter.get("/avg", mediaAvaliacoes);
avaliacaoApiRouter.post("/", criarAvaliacao);


export default avaliacaoApiRouter;
