export class Veiculo{
    public placa : string;
    public cor : string;
    public modelo : string;
    public qtd_acentos : number;
    public readonly CPF: string;

    constructor(placa:string, cor:string, modelo: string, qtd_acentos: number, idMotorista:string){
        this.placa = placa;
        this.cor = cor;
        this.modelo = modelo;
        this.qtd_acentos = qtd_acentos;
        this.CPF = idMotorista
    }

    toString(){
        return `Placa: ${this.placa}. Cor: ${this.cor}. Modelo: ${this.modelo}. qtd_acentos: ${this.qtd_acentos}.`
    }

}