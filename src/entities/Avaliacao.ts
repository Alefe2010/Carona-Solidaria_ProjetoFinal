export class Avaliacao{
    public readonly nota: number;
    public comentario: string;
    public tipoAvaliador: string;
    public readonly idCorrida: number;
    public readonly CPF: string 

    constructor( nota: number, comentario: string, tipoAvaliador: string, idCorrida: number, CPF: string){
        this.nota = nota;
        this.comentario = comentario;
        this.tipoAvaliador = tipoAvaliador;
        this.idCorrida = idCorrida;
        this.CPF = CPF;
    };

}
