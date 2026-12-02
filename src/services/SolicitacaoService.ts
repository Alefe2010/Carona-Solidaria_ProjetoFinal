import { SolicitacaoCarona } from "../entities/SolicitacaoCarona.ts"
import { SolicitacaoRepository } from "../repositories/SolicitacaoRepository.ts"
import { OfertaService } from "./OfertaService.ts"
import type { PontoEncontro } from "../entities/PontoEncontro.ts"
import {PontoEncontroService} from "../services/PontoEncontroService.ts"


export class SolicitacaoService {
    private solicitacaoRepo: SolicitacaoRepository
    private ofertaService: OfertaService 
    private pontoEncontroService: PontoEncontroService
    // private ofertaRepo: OfertaCaronaRepository

    constructor(
        solicitacaoRepo: SolicitacaoRepository,
        // usuariroRepo: UsuarioRepository,
        // ofertarepo: OfertaCaronaRepository
        ofertaService: OfertaService,
        pontoService: PontoEncontroService


    ) {
        this.solicitacaoRepo = solicitacaoRepo
        this.ofertaService = ofertaService
        this.pontoEncontroService = pontoService
        // this.ofertaRepo = ofertarepo
    }

    // completo
    public async cadastrarSolicitacao(horario: string, idPontoEncontro:number, idOferta:number, cpf:string): Promise<void> {

        if(!cpf || !horario || !idOferta || !idPontoEncontro){throw Object.assign(new Error("Dados inválidos. Preencha todos"), { status: 400 })}
        let existOffer = await this.ofertaService.buscarPorId(idOferta)
        let existPontoEnc = await this.pontoEncontroService.buscarPorId(idPontoEncontro)
        
        if(!existOffer){throw Object.assign(new Error("Oferta não encontrada"), { status: 404 })}
        if(!existPontoEnc){throw Object.assign(new Error("Ponto de encontro não encontrado. Cadastre um"), { status: 404 })}
        if(existOffer.CPF === cpf){throw Object.assign(new Error("Não pode solicitar uma carona para sua própria carona!"), { status: 403 })}

        // validar se o horario fornecido não é antes do horário da corrida
        const dataHoraOferta: Date = new Date(existOffer.dataHorario)
        const [hora, minuto] = horario.split(":").map(Number)
        const dataHoraSol: Date = new Date(dataHoraOferta)
        dataHoraSol.setHours(hora ?? NaN, minuto ?? NaN, 0, 0)

        if(Number.isNaN(dataHoraSol.getTime())){throw Object.assign(new Error("Horário inválido"), { status: 400 })}
    
        const diffMs: number = dataHoraSol.getTime() - dataHoraOferta.getTime(); 

        if(diffMs < 0){
            throw Object.assign(new Error("O horário solicitado não pode ser anterior da oferta!"), { status: 400 })
        }

        await this.solicitacaoRepo.cadastrarSolicitacao(horario,idPontoEncontro, idOferta, cpf)

    }

    // Filtra apenas as solicitações com status 'ACEITA'
    public async filtrarSolicitacoesAceitas(idOferta: number): Promise<SolicitacaoCarona[]> {
        if (!idOferta) {
            throw new Error("O ID da oferta é obrigatório para filtrar as solicitações.");
        }

        try{

            const oferta = await this.ofertaService.buscarPorId(idOferta);
            if (!oferta) {
                throw new Error("Oferta de carona não encontrada.");
            }
    
            return await this.solicitacaoRepo.buscarSolicitacoesAceitas(idOferta);
        }
        catch(error:any){
            throw Object.assign(new Error(error.message), { status: error.status })
        }
    }
    public async buscarPorId(idSolicitacao: number): Promise<SolicitacaoCarona>{
        if(!idSolicitacao){throw Object.assign(new Error("Não é possível buscar a solicitação"), { status: 400 })}

        const solicitacao = await this.solicitacaoRepo.buscarPorId(idSolicitacao)

        if(!solicitacao){throw Object.assign(new Error("Não existe uma solicitação com este id"), { status: 404 })}
        
        return solicitacao
    }
    // completo
    public async atualizarDados(idSolicitacao: number, dados: Record<string, any>, cpf:string): Promise<void> {
        if(!idSolicitacao){throw Object.assign(new Error("Dados inválidos. Insira um id válido"), { status: 400 })}
        
        const existSol = await this.solicitacaoRepo.buscarPorId(idSolicitacao)
        if(!existSol){throw Object.assign(new Error("Não foi possível editar a solicitação. Não foi encontrada"), { status: 404 })}
        if(existSol.CPF !== cpf){throw Object.assign(new Error("Sem permissão para atualização dos dados"), { status: 403 })}

        const atributos = ["horario", "idPontoEncontro"]
        const dadosValidos: Record<string, any> = {}

        for(const atributo of atributos){
            if(dados[atributo]){
                dadosValidos[atributo] = dados[atributo]
            }
        }
        if(Object.keys(dadosValidos).length === 0){throw Object.assign(new Error("Não há como atualizar sem nenhum dado válido"), { status: 400 })}

        await this.solicitacaoRepo.atualizarDados(idSolicitacao, dadosValidos)

    }

    // completo
    public async excluirSolicitacao(idSolicitacao: number, cpf:string): Promise<void> {
        if(!idSolicitacao || !cpf){throw Object.assign(new Error("Não é possível excluir a solicitação sem fornecer o ID dela ou sem seu identificador"), { status: 400 })}

        const existSol = await this.buscarPorId(idSolicitacao)
        
        if(!existSol){throw Object.assign(new Error("Não foi possível encontrar a solicitação. Não existe."), { status: 404 })}

        if(existSol.CPF !== cpf){throw Object.assign(new Error("Sem autorização para excluir a solicitação"), { status: 403 })}

        await this.solicitacaoRepo.excluirSolicitacao(idSolicitacao)
    }

    //completo
    public async solicitacaoAceita(idSolicitacao: number, cpf:string): Promise<void> {
        if(!idSolicitacao){throw Object.assign(new Error("Não é possível mudar o estado da solicitação sem fornecer o ID dela"), { status: 400 })}
        
        const existSolicitacao = await this.solicitacaoRepo.buscarPorId(idSolicitacao)

        if(!existSolicitacao){throw Object.assign(new Error("Solicitação não encontrada"), { status: 404 })}

        const oferta = await this.ofertaService.buscarPorId(existSolicitacao.idOferta)

        if(!oferta){throw Object.assign(new Error("Oferta não encontrada"), { status: 404 })}
        
        if(oferta.CPF !== cpf){throw Object.assign(new Error("Não possui a autorização de mudança"), { status: 403 })}

        const solicAceitas = await this.solicitacaoRepo.buscarSolicitacoesAceitas(existSolicitacao.idOferta)

        const vagas = oferta.numeroVagas ?? 0
        
        if(solicAceitas.length >= vagas ){
            throw Object.assign(new Error("Não é possível aceitar a solicitação. Todas as vagas da oferta já foram preenchidas."), { status: 409 })
        }

        await this.solicitacaoRepo.mudarSituacaoAceito(idSolicitacao)
    }

    // completo
    public async solicitacaoNegada(idSolicitacao: number, cpf:string): Promise<void> {

        if(!idSolicitacao){throw Object.assign(new Error("Não é possível mudar o estado da solicitação sem fornecer o ID dela"), { status: 400 })}
        
        const existSolicitacao = await this.solicitacaoRepo.buscarPorId(idSolicitacao)

        if(!existSolicitacao){throw Object.assign(new Error("Solicitação não encontrada"), { status: 404 })}

        const oferta = await this.ofertaService.buscarPorId(existSolicitacao.idOferta)

        if(!oferta){throw Object.assign(new Error("Oferta não encontrada"), { status: 404 })}
        
        if(oferta.CPF !== cpf){throw Object.assign(new Error("Não possui a autorização de mudança"), { status: 403 })}

        await this.solicitacaoRepo.mudarSituacaoNegado(idSolicitacao)
    }

    //completo
    public async buscarSolicitacoesUsuario(cpf: string): Promise<SolicitacaoCarona[] | null>{
        if(!cpf){throw Object.assign(new Error("Dados inválidos. Envie um cpf válido"), { status: 400 })}
        const solicitacoes = await this.solicitacaoRepo.buscarSolicitacoesUsuario(cpf)

        return solicitacoes
    }

    //completo
    public async buscarSolicitacoesOferta(idOferta: number){

        if(!idOferta){throw Object.assign(new Error("Dados inválidos"), { status: 400 })}
        const existOffer = await this.ofertaService.buscarPorId(idOferta)
        if(!existOffer){throw Object.assign(new Error("Não existe essa oferta"), { status: 404 })}
        const solicitacoes = await this.solicitacaoRepo.buscarSolicitacoesOferta(idOferta)

        return solicitacoes
    }
    // completo
    public async filtrarSolAceitasOferta(idOferta:number){
        if(!idOferta){throw Object.assign(new Error("Dados inválidos! Adicione um id"), { status: 400 })}
        const existOffer = await this.ofertaService.buscarPorId(idOferta)
        if(!existOffer){throw Object.assign(new Error("Não existe essa oferta"), { status: 404 })}

        const solicitacoesAceitas = await this.solicitacaoRepo.buscarSolicitacoesAceitas(idOferta)
        return solicitacoesAceitas
    }

    public async buscarSolicitacoesRecebidas(cpf: string, idOferta?: number, situacao?: string){
        if(!cpf){throw Object.assign(new Error("Dados inválidos. Envie um cpf válido"), { status: 400 })}
        const situacoesValidas = ["PENDENTE", "ACEITA", "NEGADA"]
        const sit = situacao ? String(situacao).toUpperCase() : undefined
        if(sit && !situacoesValidas.includes(sit)){throw Object.assign(new Error("Situação inválida"), { status: 400 })}
        const id = idOferta ? Number(idOferta) : undefined
        return await this.solicitacaoRepo.buscarSolicitacoesRecebidas(cpf, id, sit)
    }
}
