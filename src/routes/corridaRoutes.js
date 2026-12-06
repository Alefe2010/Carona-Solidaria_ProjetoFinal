import express from "express"
const corridaRouter = express.Router()
import { fileURLToPath } from "url";
import path from "path"
import verifyJWT from "../middleware/auth.js"
import { UsuarioRepository } from "../repositories/UsuarioRepository.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const usuarioRepo = new UsuarioRepository()
    
corridaRouter.get("/", verifyJWT, async (req, res) => {
    try {
        const usuario = await usuarioRepo.buscarPorCPF(req.user.CPF)
        const arquivo = usuario?.cnh ? "historico_motorista.html" : "historico_passageiro.html"
        res.sendFile(path.join(__dirname, "..", "views", arquivo))
    } catch (err) {
        res.status(500).send("Erro interno do servidor")
    }
})

corridaRouter.get("/:id", (req, res)=>{
    res.sendFile(path.join(__dirname, "..", "views", "detalhes_corrida.html"))
})

export default corridaRouter