import {OfertaService} from "../services/OfertaService.ts"
import { OfertaCaronaRepository } from "../repositories/OfertaRepository.ts"
import jwt from "jsonwebtoken"
import { VeiculoRepository } from "../repositories/VeiculoRepository.ts"

const ofertaRepository = new OfertaCaronaRepository()
const veiculoRepository = new VeiculoRepository()
const ofertaService = new OfertaService(ofertaRepository, veiculoRepository)


export const buscarOfertas = async(req, res)=>{
    try{
        const ofertas = await ofertaService.buscarOfertas()
        res.status(200).json({ofertas: ofertas})
    }catch(err){
        res.status(500).json({message: "erro: " + err})
    }
}
export const criarOferta = async (req, res)=> {
    try{
        const {numeroVagas, destino, origem, dataHora, placa} = req.body
        const token = req.cookies?.token
        const CPF = jwt.verify(token, process.env.jwt_secret).CPF

        if(!numeroVagas|| !destino || !origem || !dataHora || !placa){
            return res.status(400).json({message: "Dados inválidos!"})
        }
    
        await ofertaService.criarOferta(numeroVagas, origem, destino, dataHora, CPF, placa)
        return res.status(200).json({message: "Cadastro de Oferta completo!"})
    }
    catch(err){
        return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })
    }
}

export const atualizarDados = async(req, res) => {
    try{
        const token = req.cookies?.token
        const cpf = jwt.verify(token, process.env.jwt_secret).CPF
        const {origem, destino, dataHorario, numeroVagas} = req.body
        const idOferta = req.params.id
        const dadosOferta = {origem: origem, destino: destino, dataHorario: dataHorario, numeroVagas: numeroVagas}
        
        await ofertaService.atualizarDados(idOferta, dadosOferta, cpf)
        
        return res.status(200).json({message: "Atualizado!"})
    }
    catch(err){
        return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })
    }
}

export const buscarPorId = async(req, res) => {
    try {
        const idOferta = req.params.id
        const oferta = await ofertaService.buscarPorId(idOferta)
        return res.status(200).json({oferta: oferta, message: "Busca concluída"})
        
    } 
    catch (err) {
        return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })
    }

}

export const filtrarOfertas = async(req, res) => {
    try {
        const filtros = req.body
        const ofertasFiltradas = await ofertaService.filtroOfertas(filtros)
        return res.status(200).json({ofertasFiltradas: ofertasFiltradas})
    } catch (err) {
        return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })
    }
}

export const excluirOferta = async(req, res)=>{
    try {
        const idOferta = req.params.id
        const token = req.cookies?.token
        const cpf = jwt.verify(token, process.env.jwt_secret).CPF
        await ofertaService.excluirOferta(idOferta, cpf)
        return res.status(200).json({message: "Deletado com sucesso!"})
        
    } catch (err) {
        return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })
    }
}

export const buscarOfertasDeUsuario = async (req, res) =>{
    try{
        const token = req.cookies?.token
        const cpf = jwt.verify(token, process.env.jwt_secret).CPF
        const ofertas =  await ofertaService.buscarOfertasDeUsuario(cpf)
        if(!ofertas){return res.status(404).json({message: "Não encontrado"})}
        return res.status(200).json({ofertas: ofertas})
    }
    catch(err){
        return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })
    }
}

export const qntdOfertasUsuario = async(req, res)=>{
    try {
    } catch (err) {
        return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })
        
    }
}
