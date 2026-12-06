import { AvaliacaoService } from "../services/AvaliacaoService.ts";
import { AvaliacaoRepository } from "../repositories/AvaliacaoRepository.ts";
import { CorridaRepository } from "../repositories/CorridaRepository.ts";
import { OfertaCaronaRepository } from "../repositories/OfertaRepository.ts";
import { SolicitacaoRepository } from "../repositories/SolicitacaoRepository.ts";
import { UsuarioRepository } from "../repositories/UsuarioRepository.ts";

const avaliacaoService = new AvaliacaoService(
    new AvaliacaoRepository(),
    new CorridaRepository(),
    new OfertaCaronaRepository(),
    new SolicitacaoRepository(),
    new UsuarioRepository()
)

const erro = (res, err) => res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })

// Quem avalia vem sempre do token; o tipo (MOTORISTA/PASSAGEIRO) é decidido pelo papel na corrida.
export const criarAvaliacao = async(req, res) => {
    try {
        const { idCorrida, nota, comentario, CPF } = req.body
        await avaliacaoService.fazerAvaliacao(Number(idCorrida), nota, comentario, req.user.CPF, CPF)
        return res.status(201).json({message: "Avaliação cadastrada"})
    } catch (err) {
        return erro(res, err)
    }
}

// Avaliações recebidas pelo usuário logado. ?tipo=MOTORISTA|PASSAGEIRO filtra por quem avaliou.
export const filtrarAvaliacoes = async(req, res) => {
    try {
        const avaliacoes = await avaliacaoService.filtrarAvaliacoes(req.user.CPF, req.query.tipo)
        return res.status(200).json({avaliacoes: avaliacoes})
    } catch (err) {
        return erro(res, err)
    }
}

export const mediaAvaliacoes = async(req, res) => {
    try {
        const media = await avaliacaoService.mediaAvaliacoes(req.user.CPF, req.query.tipo)
        return res.status(200).json({mediaAval: media})
    } catch (err) {
        return erro(res, err)
    }
}

// Corridas em que o usuário pode avaliar alguém (e quem)
export const listarAvaliaveis = async(req, res) => {
    try {
        const corridas = await avaliacaoService.listarAvaliaveis(req.user.CPF)
        return res.status(200).json({corridas: corridas})
    } catch (err) {
        return erro(res, err)
    }
}
