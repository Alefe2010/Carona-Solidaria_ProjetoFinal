import VeiculoService from "../services/VeiculoService.ts";
import { VeiculoRepository } from "../repositories/VeiculoRepository.ts";

import jwt from "jsonwebtoken"

const veiculoRepository = new VeiculoRepository()
const veiculoService = new VeiculoService(veiculoRepository)

export const buscarVeiculos = async(req, res)=>{
    try{
        const veiculos = await veiculoService.buscarVeiculos()
        return res.status(200).json({veiculos: veiculos})
    }catch(err){
       return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })
    }
}
export const cadastrarVeiculo = async (req, res)=> {
    try{
        const {cor, modelo} = req.body
        const placa = typeof req.body.placa === "string" ? req.body.placa.trim().toUpperCase() : req.body.placa
        const qtd_acentos = Number(req.body.qntdAcentos ?? req.body.qtd_acentos)
        const token = req.cookies?.token
        const CPFUser = jwt.verify(token, process.env.jwt_secret).CPF
        await veiculoService.cadastrarVeiculo(placa, cor, modelo, qtd_acentos, CPFUser)
        return res.status(200).json({message: "Veículo cadastrado!"})
    }
    catch(err){
        if(err.code === "ER_DUP_ENTRY"){return res.status(409).json({ message: "Já existe um veículo cadastrado com essa placa." })}
       return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })
    }
}

export const atualizarDados = async(req, res) => {
    try {
        const token = req.cookies?.token
        const cpf = jwt.verify(token, process.env.jwt_secret).CPF
        const {cor, modelo} = req.body
        const qtd_acentos = req.body.qntdAcentos ?? req.body.qtd_acentos
        const placa = req.params.id
        const dadosOferta = {qtd_acentos: qtd_acentos, cor: cor, modelo: modelo}
        
        await veiculoService.atualizarDados(placa, dadosOferta, cpf)
        return res.status(200).json({message: "Atualizado!"})

    } catch (err) {
        return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })
    }
}

export const buscarPorId = async(req, res) => {
    try{
        const veiculo = await veiculoService.buscarPorId(req.params.id)
        return res.status(200).json({veiculo: veiculo, message: "Busca concluída"})
    }
    catch(err){
        return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })
    }

}

export const excluirVeiculo = async(req, res)=>{
    try{
        const token = req.cookies?.token
        const cpf = jwt.verify(token, process.env.jwt_secret).CPF
        const placa = req.params.id
        await veiculoService.excluirVeiculo(placa, cpf)
        return res.status(200).json({message: "Deletado com sucesso!"})
    }catch(err){
        return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })
    }
}

export const buscarVeiculosUsuario = async (req, res) =>{
    try{
        const token = req.cookies?.token
        const payload = jwt.verify(token, process.env.jwt_secret)
        const idUser = payload.CPF
        const veiculos = await veiculoService.buscarVeiculosUsuario(idUser)
        return res.status(200).json({veiculos: veiculos})
    }
    catch(err){
        return res.status(err.status || 500).json({ message: err.message || "Erro interno do servidor" })
    }
}
