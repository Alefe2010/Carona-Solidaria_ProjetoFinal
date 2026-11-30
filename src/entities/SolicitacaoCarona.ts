import { SolicitacaoRepository } from "../repositories/SolicitacaoRepository.ts";
import { SolicitacaoService } from "../services/SolicitacaoService.ts";

export class SolicitacaoCarona{
    // O idSolicitacao é gerado automaticamente pelo banco (AUTO_INCREMENT).
    // Fica como opcional para permitir instanciar antes de salvar e acessá-lo após a busca no banco.
    private readonly _idSolicitacao?: number | undefined;
    private _status: string;
    private _horario: string;
    private readonly _idOferta: number;
    private _qtdVaga: number
    private readonly _CPF: string
    
    constructor(qtdVaga: number, horario: string, idOferta: number, cpf: string, status: string = "PENDENTE", idSolicitacao?: number | undefined){
        this._status = status
        this._horario = horario
        this._idOferta = idOferta
        this._CPF = cpf
        this._qtdVaga = qtdVaga
        this._idSolicitacao = idSolicitacao 
    }
    
    public get cpfUsuario(){return this._CPF}
    public get idSolicitacao(){return this._idSolicitacao}
    public get status(){return this._status}
    public get horario(){return this._horario}
    public get ofertaCarona(){return this._idOferta}
    public get qtdVaga(){return this._qtdVaga}
    
    public situacaoAceita(){this._status = "ACEITA"}
    public situacaoNegada(){this._status = "NEGADA"}

}

export default SolicitacaoCarona;