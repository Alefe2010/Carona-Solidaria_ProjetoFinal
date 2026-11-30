import { PontoEncontroService } from "../services/PontoEncontroService.ts"
import { PontoEncontroRepository } from "../repositories/PontoEncontroRepository.ts"

const pontoRepository = new PontoEncontroRepository()
const pontoService = new PontoEncontroService(pontoRepository)

export const cadastrarPonto = async (req, res) => {
    try {
        const { rua, bairro, pontoReferencia } = req.body

        await pontoService.cadastrarPonto(rua, bairro, pontoReferencia)

        return res.status(201).json({
            message:" ponto cadastrado com sucesso"
        })

    } catch (err) {
        return res.status(400).json({
            message: "Erro ao cadastrar ponto: " + err
        })
    }
}

export const buscarPorId = async (req, res) => {
    try {
        const idPonto_encontro = Number(req.params.id)

        const ponto = await pontoService.buscarPorId(idPonto_encontro)

        if (!ponto) {
            return res.status(404).json({
                message: "ponto de encontro nao encontrado"
            })
        }

        return res.status(200).json({ ponto: ponto })

    } catch (err) {
        return res.status(500).json({
            message: "erro ao buscar: " + err
        })
    }
}
export const buscarPontos = async (req, res) => {
    try {
        const pontos = await pontoService.buscarPontos()

        return res.status(200).json({ pontos: pontos })

    } catch (err) {
        return res.status(500).json({
            message: "erro ao buscar os pontos: " + err
        })
    }
}

export const atualizarPonto = async (req, res) => {
    try {
        const idPonto_encontro = Number(req.params.id)

        const { rua, bairro, pontoReferencia } = req.body

        await pontoService.atualizarPonto(idPonto_encontro, rua, bairro, pontoReferencia)

        return res.status(200).json({
            message: "ponto atualizado"
        })

    } catch (err) {
        return res.status(400).json({
            message: "erro ao atualizar o ponto: " + err
        })
    }
}

export const excluirPonto = async (req, res) => {
    try {
        const idPonto_encontro = Number(req.params.id)

        await pontoService.excluirPonto(idPonto_encontro)

        return res.status(200).json({
            message: "ponto excluido com sucesso"
        })
    } catch (err) {
        return res.status(400).json({
            message: "erro ao excluir o ponto: " + err
        })
    }
}