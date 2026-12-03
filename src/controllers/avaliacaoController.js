import { AvaliacaoService } from "../services/AvaliacaoService.ts";
import { AvaliacaoRepository } from "../repositories/AvaliacaoRepository.ts";

const avaliacaoRepo = new AvaliacaoRepository()
const avaliacaoService = new AvaliacaoService(avaliacaoRepo)

export const criarAvaliacao = async(req, res) => {
    try {
        const {idCorrida, nota, comentario, tipoAvaliador, CPF} = req.body
        await avaliacaoService.fazerAvaliacao(idCorrida, nota, comentario, tipoAvaliador, CPF)
        return res.status(200).json({message: "Avaliação cadastrada"})

    } catch (error) {
        return res.status(err.status || 500).json({ message: error.message || "Erro interno do servidor" })
    }
}

export const filtrarAvaliacoes = async(req, res) => {
    try {
        const cpf = req.user.CPF
        const avaliacoes = await avaliacaoService.filtrarAvaliacoes(cpf)
        return res.status(200).json({avaliacoes: avaliacoes})
    } catch (error) {
        return res.status(err.status || 500).json({ message: error.message || "Erro interno do servidor" })
    }
}

export const mediaAvaliacoes = async(req, res) => {
    try {
        const cpf = req.user.CPF
        const media = await avaliacaoService.mediaAvaliacoes(cpf)
        return res.status(200).json({mediaAval: media})
    } catch (error) {
        return res.status(err.status || 500).json({ message: error.message || "Erro interno do servidor" }) 
    }
}