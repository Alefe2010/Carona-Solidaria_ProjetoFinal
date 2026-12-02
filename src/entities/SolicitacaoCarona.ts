import { SolicitacaoRepository } from "../repositories/SolicitacaoRepository.ts";
import { SolicitacaoService } from "../services/SolicitacaoService.ts";

export class SolicitacaoCarona{
    public readonly idSolicitacao: number;
    public situacao: string;
    public horario: string;
    public readonly idOferta: number;
    public idPontoEncontro: number
    public readonly CPF: string
    
    constructor(idSolicitacao: number, situacao:string = "PENDENTE", horario: string, idOferta: number, idPontoEncontro: number, idPassageiro: string){
        this.idSolicitacao = idSolicitacao
        this.situacao = situacao
        this.horario = horario
        this.idOferta = idOferta
        this.idPontoEncontro = idPontoEncontro
        this.CPF = idPassageiro
    }

    public situacaoAceita(){this.situacao = "ACEITA"}
    public situacaoNegada(){this.situacao = "NEGADA"}

}

export default SolicitacaoCarona;