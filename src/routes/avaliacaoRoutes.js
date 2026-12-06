import express from "express"
const avaliacaoRouter = express.Router()
import { fileURLToPath } from "url";
import path from "path"
import verifyJWT from "../middleware/auth.js"
import { UsuarioRepository } from "../repositories/UsuarioRepository.ts"

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const usuarioRepo = new UsuarioRepository()

// /evaluation entrega a página conforme o tipo do usuário logado:
//  - motorista (tem CNH)  -> avaliações feitas por passageiros
//  - passageiro (sem CNH) -> avaliações feitas por motoristas
avaliacaoRouter.get("/", verifyJWT, async (req, res) => {
    try {
        const usuario = await usuarioRepo.buscarPorCPF(req.user.CPF)
        const arquivo = usuario?.cnh ? "avaliacoes_motorista.html" : "avaliacoes_passageiro.html"
        res.sendFile(path.join(__dirname, "..", "views", arquivo))
    } catch (err) {
        res.status(500).send("Erro interno do servidor")
    }
})

export default avaliacaoRouter;
