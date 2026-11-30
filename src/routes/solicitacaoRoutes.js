import express from "express"
const solicitacaoRouter = express.Router()
import { fileURLToPath } from "url";
import path from "path"

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
    
solicitacaoRouter.get("/my-requests", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "views", "minhas_solicitacoes.html"))
})
solicitacaoRouter.get("/received-requests", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "views", "solicitacoes_recebidas.html"))
})


export default solicitacaoRouter;