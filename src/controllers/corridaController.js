import { CorridaRepository } from "../repositories/CorridaRepository.ts"
import { OfertaCaronaRepository } from "../repositories/OfertaRepository.ts"
import { SolicitacaoRepository } from "../repositories/SolicitacaoRepository.ts"
import { CorridaService } from "../services/CorridaService.ts"

import jwt from "jsonwebtoken"

const corridaRepository = new CorridaRepository()
const ofertaRepository = new OfertaCaronaRepository()
const solicitacaoRepository = new SolicitacaoRepository()
const corridaService = new CorridaService(corridaRepository, solicitacaoRepository, ofertaRepository)

export const buscarCorridasUsuario = async(req, res) => {
    try{
        const token = req.cookies?.token
        const cpf = jwt.verify(token, process.env.jwt_secret).CPF
        const corridas = await corridaService.buscarCorridasUsuarioDetalhadas(cpf)
        return res.status(200).json({corridas: corridas})
    }
    catch(err){
       return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })
    }
}

export const criarCorrida = async(req, res) => {
    try{
        const idOferta = req.params.id ?? req.body?.idOferta
        await corridaService.criarCorrida(idOferta)
        return res.status(200).json({message: "Corrida criada!"})
    }
    catch(err){
       return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })
    }
}

export const buscarPorId = async(req, res) => {
    try{
        const idCorrida = req.params.id
        const corrida = await corridaService.buscarPorId(idCorrida)
        return res.status(200).json({corrida: corrida})
    }
    catch(err){
       return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })
    }
}

export const ListarParticipantesCorrida = async(req, res) => {
    try{
        const idCorrida = req.params.id
        const participantes = await corridaService.ListarParticipantesCorrida(idCorrida)

        if(!participantes){
            return res.status(404).json({ message: "Corrida não encontrada" })
        }

        return res.status(200).json({participantes: participantes})
    }
    catch(err){
       return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })
    }
}
export const finalizarCorrida = async(req, res) =>{
    try {
        const idCorrida = req.params.id
        await corridaService.finalizarCorrida(idCorrida)
        return res.status(200).json({message: "Corrida finalizada!"})
    }
    catch (err) {
        return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })
    }
} 