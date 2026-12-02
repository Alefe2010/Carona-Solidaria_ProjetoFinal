export class Avaliacao{
    public readonly idAvaliacao: number; 
    public readonly nota: number;
    public comentario: string;
    public tipoAvaliador: string;
    public readonly idCorrida: number;
    public readonly CPF: number 

    constructor(idAvaliacao: number, nota: number, comentario: string, tipoAvaliador: string, idCorrida: number, CPF: number){
        this.idAvaliacao = idAvaliacao;
        this.nota = nota;
        this.comentario = comentario;
        this.tipoAvaliador = tipoAvaliador;
        this.idCorrida = idCorrida;
        this.CPF = CPF;
    };

}
