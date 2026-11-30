export class OfertaCarona{
    public idOferta: number;
    public numeroVagas: number;
    public dataHorario: Date;
    public origem: string;
    public destino: string;
    public placa: string
    public CPF: string;

    constructor(idOferta: number, numeroVagas: number, origem: string, destino: string, dataHorario: Date, placa: string, cpf: string){
        this.idOferta = idOferta;
        this.numeroVagas = numeroVagas;
        this.dataHorario = dataHorario
        this.origem = origem;
        this.destino = destino;
        this.placa = placa
        this.CPF = cpf
    }
}