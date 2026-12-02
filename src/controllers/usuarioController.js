import jwt from "jsonwebtoken"
import { UsuarioService } from "../services/UsuarioService.ts"
import { UsuarioRepository } from "../repositories/UsuarioRepository.ts"
import { VeiculoRepository } from "../repositories/VeiculoRepository.ts"

const usuarioService = new UsuarioService(new UsuarioRepository())
const veiculoRepository = new VeiculoRepository()
const cpfLogado = (req) => jwt.verify(req.cookies?.token, process.env.jwt_secret).CPF
const erro = (res, err) => res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })

export async function atualizarDados(req, res) {
    try {
        const { email, nome, telefone, cnh, dataNasc } = req.body
        await usuarioService.atualizarDados(req.params.id, { email, nome, telefone, cnh, dataNasc }, cpfLogado(req))
        return res.status(200).json({ message: "Atualizado!" })
    } catch (err) { return erro(res, err) }
}

export async function buscarPorId(req, res) {
    try {
        const usuario = await usuarioService.buscarPorCPF(req.params.id)
        if (!usuario) return res.status(404).json({ message: "Usuário não encontrado" })
        const { senha, ...seguro } = usuario
        return res.status(200).json({ usuario: seguro, message: "Busca concluída" })
    } catch (err) { return erro(res, err) }
}

export async function excluirUsuario(req, res) {
    try {
        if (req.params.id !== cpfLogado(req)) return res.status(403).json({ message: "Sem autorização" })
        await usuarioService.excluirUsuario(req.params.id)
        res.clearCookie("token")
        return res.status(200).json({ message: "Deletado com sucesso!" })
    } catch (err) { return erro(res, err) }
}

export async function CarrosUsuario(req, res) {
    try {
        const carros = await veiculoRepository.buscarVeiculosUsuario(req.params.id)
        return res.status(200).json({ carros })
    } catch (err) { return erro(res, err) }
}
