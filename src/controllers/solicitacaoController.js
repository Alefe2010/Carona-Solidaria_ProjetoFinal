import { OfertaCaronaRepository } from "../repositories/OfertaRepository.ts"
import { SolicitacaoRepository } from "../repositories/SolicitacaoRepository.ts"
import {PontoEncontroRepository}  from "../repositories/PontoEncontroRepository.ts"
import { PontoEncontroService } from "../services/PontoEncontroService.ts"
import { VeiculoRepository } from "../repositories/VeiculoRepository.ts"
import { OfertaService } from "../services/OfertaService.ts"
import { SolicitacaoService } from "../services/SolicitacaoService.ts"

import jwt from "jsonwebtoken"

const solicitacaoRepository = new SolicitacaoRepository()
const ofertaRepository = new OfertaCaronaRepository()
const pontoRepository = new PontoEncontroRepository()
const veiculoRepository = new VeiculoRepository() 
const ofertaService = new OfertaService(ofertaRepository, veiculoRepository)
const pontoService = new PontoEncontroService(pontoRepository)
const solicitacaoService = new SolicitacaoService(solicitacaoRepository, ofertaService, pontoService)

// concluido
export const buscarSolicitacoesUsuario = async(req, res) =>{
    try{
        const cpf = req.user.CPF;
        const solicitacoesUser = await solicitacaoService.buscarSolicitacoesUsuario(cpf)
        res.status(200).json({solicitacoes: solicitacoesUser})
    }
    catch(err){
       return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })    
    }
}
// concluido
export const cadastrarSolicitacao = async(req, res) => {
    try{
        const {horario, idPontoEncontro, idOferta} = req.body
        const cpf = req.user.CPF;

        await solicitacaoService.cadastrarSolicitacao(horario, idPontoEncontro, idOferta, cpf)
        return res.status(200).json({message: "Solicitação cadastrada"})
    }
    catch(err){
       return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })    }

}
//concluido
export const buscarPorId = async (req, res) => {
    try{
        const idSolicitacao = req.params.id
        const solicitacao = await solicitacaoService.buscarPorId(idSolicitacao)
        return res.status(200).json({solicitacao: solicitacao})
    }
    catch(err){
       return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })    }
}
// concluido
export const atualizarDados = async(req, res) => {
    try{
        const {horario, idPontoEncontro} = req.body
        const idSolicitacao = req.params.id
        const cpf = req.user.CPF;
        const dadosSolic = {idPontoEncontro: idPontoEncontro, horario: horario}
        
        await solicitacaoService.atualizarDados(idSolicitacao, dadosSolic, cpf)
        
        return res.status(200).json({message: "Atualizado!"})
    }
    catch(err){
       return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })    }
}
// concluido
export const excluirSolicitacao = async(req, res) => {
    try{
        const idSol = req.params.id
        const cpf = req.user.CPF;
        await solicitacaoService.excluirSolicitacao(idSol, cpf)
        return res.status(200).json({message: "Deletado com sucesso!"})
    }
    catch(err){
       return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })    }
}
// concluido
export const solicitacaoAceita = async(req, res) => {
    try{
        const idSol = req.params.id
        const cpf = req.user.CPF;
        await solicitacaoService.solicitacaoAceita(idSol, cpf)
        res.status(200).json({message: "Solicitação aceita!"})
    }
    catch(err){
       return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })    }
}
//concluido
export const solicitacaoNegada = async(req, res) => {
    try{
        const idSol = req.params.id
        const cpf = req.user.CPF;
        await solicitacaoService.solicitacaoNegada(idSol, cpf)
        res.status(200).json({message: "Solicitação negada!"})
    }
    catch(err){
       return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })    }
}
//concluido
export const filtrarSolAceitasOferta = async(req, res) => {
    try{
        const idOferta = req.params.id
        const solicitacoes = await solicitacaoService.filtrarSolAceitasOferta(idOferta)
        res.status(200).json({solicitacoes: solicitacoes})
    }
    catch(err){
       return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })    }
}
export const buscarSolicitacoesOferta = async(req, res)=>{
    try{
        const idOferta = req.params.id
        const solicitacoes = await solicitacaoService.buscarSolicitacoesOferta(idOferta)
        res.status(200).json({solicitacoes: solicitacoes})
    }
    catch(err){
       return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })    }
}

export const buscarSolicitacoesRecebidas = async(req, res)=>{
    try{
        const cpf = req.user.CPF;
        const {idOferta, situacao} = req.query
        const solicitacoes = await solicitacaoService.buscarSolicitacoesRecebidas(cpf, idOferta, situacao)
        res.status(200).json({solicitacoes: solicitacoes})
    }
    catch(err){
       return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })    }
}
