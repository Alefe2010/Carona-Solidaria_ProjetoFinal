import { OfertaCarona } from "./OfertaCarona.ts";
import { SolicitacaoCarona } from "./SolicitacaoCarona.ts";

export class Corrida{
    public readonly idCorrida : number
    public dataHoraFinal : string | null
    public situacaoCorrida: string
    public readonly idOferta: number

    constructor(idCorrida: number, dataHoraFinal: string | null = null, situacaoCorrida: string = "EM PROCESSO", idOferta:number){
        this.idCorrida = idCorrida;
        this.dataHoraFinal = dataHoraFinal;
        this.situacaoCorrida  = situacaoCorrida;
        this.idOferta = idOferta
    }

    public finalizarCorrida(horaFinal:string){
        this.situacaoCorrida = "FINALIZADA"
        this.dataHoraFinal = horaFinal
    }
}