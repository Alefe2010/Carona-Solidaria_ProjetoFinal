export class PontoEncontro{
    public readonly idPontoEncontro: number;
    public bairro: string;
    public rua: string;
    public pontoReferencia: string;

    constructor(idPontoEncontro: number, bairro: string, rua: string, pontoReferencia: string){
        this.idPontoEncontro = idPontoEncontro;
        this.bairro = bairro;
        this.rua = rua
        this.pontoReferencia = pontoReferencia;
    }

}