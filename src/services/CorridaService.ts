import type { Corrida } from "../entities/Corrida.ts";
import type { Usuario } from "../entities/Usuario.ts";
import type { SolicitacaoRepository } from "../repositories/SolicitacaoRepository.ts"
import type { CorridaRepository } from "../repositories/CorridaRepository.ts"
import type { OfertaCaronaRepository } from "../repositories/OfertaRepository.ts";


export class CorridaService {
    private corridaRepo: CorridaRepository
    private solicitacaoRepo: SolicitacaoRepository
    private ofertaRepo : OfertaCaronaRepository

    constructor(corridaRepo: CorridaRepository, solicitacaoRepo: SolicitacaoRepository, ofertaRepository: OfertaCaronaRepository){
        this.corridaRepo = corridaRepo
        this.solicitacaoRepo = solicitacaoRepo
        this.ofertaRepo = ofertaRepository
    }
    public async buscarCorridasUsuario(cpf:string): Promise<Corrida[] | null>{
        
        if(!cpf){throw Object.assign(new Error("Dados inválidos. Preencha todos"), { status: 400 })}
        const corridas = await this.corridaRepo.buscarCorridasUsuario(cpf)
        return corridas
    }
    public async criarCorrida(idOferta: number): Promise<void> {
        if(!idOferta){throw Object.assign(new Error("Dados inválidos. Preencha todos"), { status: 400 })}

        const existOferta = await this.ofertaRepo.buscarPorId(idOferta)
        if(!existOferta){throw Object.assign(new Error("Não existe uma oferta com esse ID"), {status: 404})}
        
        await this.corridaRepo.cadastrarCorrida(idOferta)
    }

    public async buscarPorId(idCorrida: number): Promise<Corrida | null> {
        if(!idCorrida){throw Object.assign(new Error("Sem id não é possível encontrar a corrida"), { status: 400 })}
        
        const corrida = await this.corridaRepo.buscarPorId(idCorrida)
        
        if(!corrida){throw Object.assign(new Error("Não existe uma Corrida com esse ID"), {status: 404})}

        return corrida
    }
    public async ListarParticipantesCorrida(idCorrida:number): Promise<Usuario[]>{
        const corrida = await this.corridaRepo.buscarPorId(idCorrida)
        if(!corrida){throw Object.assign(new Error("Não existe corrida com este ID"), { status: 404 })}
        
        const participantes = await this.solicitacaoRepo.filtrarPassageirosOferta(corrida.idOferta)
        return participantes
    }

    public async finalizarCorrida(idCorrida: number): Promise<void> { 
        if(!idCorrida){throw Object.assign(new Error("Sem id não é possível encontrar a corrida"), { status: 400 })}

        const corrida = await this.corridaRepo.buscarPorId(idCorrida)
        if(!corrida){throw Object.assign(new Error("Não existe corrida com este ID"), { status: 404 })}

        await this.corridaRepo.finalizarCorrida(idCorrida)
    }

}