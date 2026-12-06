import { UsuarioRepository } from "../repositories/UsuarioRepository.ts";
import { VeiculoRepository } from "../repositories/VeiculoRepository.ts";
import { AvaliacaoRepository } from "../repositories/AvaliacaoRepository.ts";

const usuarioRepo = new UsuarioRepository()
const veiculoRepo = new VeiculoRepository()
const avaliacaoRepo = new AvaliacaoRepository()

// Dados do usuário logado: cadastro, (se motorista) CNH + veículos, e média das avaliações recebidas
export const meuPerfil = async (req, res) => {
    try {
        const usuario = await usuarioRepo.buscarPorCPF(req.user.CPF)
        if (!usuario) return res.status(404).json({ message: "Usuário não encontrado" })

        const { senha, ...seguro } = usuario
        const motorista = Boolean(seguro.cnh)
        const veiculos = motorista ? (await veiculoRepo.buscarVeiculosUsuario(usuario.CPF)) ?? [] : []

        const avaliacoes = await avaliacaoRepo.filtrarAvaliacaoUsuario(usuario.CPF)
        const notas = avaliacoes.map(a => Number(a.nota)).filter(n => !Number.isNaN(n))
        const media = notas.length ? notas.reduce((a, b) => a + b, 0) / notas.length : 0

        return res.status(200).json({
            usuario: seguro,
            tipo: motorista ? "motorista" : "passageiro",
            veiculos,
            avaliacoes: { media, total: notas.length }
        })
    } catch (err) {
        return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })
    }
}
