import express from "express"
const avaliacaoApiRouter = express.Router()
import { criarAvaliacao, filtrarAvaliacoes, mediaAvaliacoes, listarAvaliaveis } from "../controllers/avaliacaoController.js";


avaliacaoApiRouter.get("/", filtrarAvaliacoes);
avaliacaoApiRouter.get("/avg", mediaAvaliacoes);
avaliacaoApiRouter.get("/available", listarAvaliaveis);
avaliacaoApiRouter.post("/", criarAvaliacao);


export default avaliacaoApiRouter;
