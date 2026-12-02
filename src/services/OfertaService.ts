import type { OfertaCarona } from "../entities/OfertaCarona.ts"
import { OfertaCaronaRepository } from "../repositories/OfertaRepository.ts"
import type { VeiculoRepository } from "../repositories/VeiculoRepository.ts";

interface FiltroOferta {
    origem?: string;
    destino?: string;
}

export class OfertaService{
    private ofertaRepo: OfertaCaronaRepository
    private veiculoRepo: VeiculoRepository
    constructor(
        ofertaRepo: OfertaCaronaRepository,
        veiculoRepo: VeiculoRepository
         
    ){
        this.ofertaRepo = ofertaRepo
        this.veiculoRepo = veiculoRepo
    }
    // completo
    public async criarOferta(
        numeroVagas:number, 
        origem:string,
        destino: string, 
        dataHora: string, 
        cpf: string, 
        placa:string): Promise<void>{

        if(!numeroVagas || !origem || !destino || !dataHora || !cpf || !placa){
            throw Object.assign(new Error("Campos inválidos ou faltando"), { status: 400 })
        }
        numeroVagas = Number(numeroVagas)
        if(!Number.isInteger(numeroVagas) || numeroVagas <= 0){throw Object.assign(new Error("Quantidade de vaga mínima é de uma vaga!"), { status: 400 })}

        const existVehicle = await this.veiculoRepo.buscarPorId(placa)

        if(!existVehicle){throw Object.assign(new Error("Não existe um veículo com essa placa. Cadastre um!"), {status: 404})}

        if(existVehicle.CPF !== cpf){throw Object.assign(new Error("Este veículo não pertence a você."), {status: 403})}

        const dataFormatada = dataHora.replace("T", " ")
        const dataObj = new Date(dataHora)
        if(isNaN(dataObj.getTime())){throw Object.assign(new Error("Data e hora inválidas!"), { status: 400 })}
        dataHora = dataFormatada.length === 16 ? dataFormatada + ":00" : dataFormatada

        const qntdAcentos = existVehicle.qtd_acentos
        
        if(numeroVagas > qntdAcentos){throw Object.assign(new Error("Não se pode colocar um a quantidade de vagas maior do que o número de acentos"), {status: 400})}
    
        await this.ofertaRepo.cadastrarOferta(numeroVagas, origem, destino, dataHora, cpf, placa)    
    }
// completo
    public async buscarOfertas(): Promise<OfertaCarona[] | null>{
        return await this.ofertaRepo.buscarOfertas()
    }
// completo
    public async buscarPorId(idOferta:number): Promise<OfertaCarona | null>{
        if(!idOferta){
            throw Object.assign(new Error("Nenhum identificador fornecido!"), { status: 400 })
        }
        return await this.ofertaRepo.buscarPorId(idOferta)

    }
// completo
    public async atualizarDados(idOferta:number, dados: Record<string, any>, cpf:string): Promise<void>{
        if(!idOferta || !cpf){
            throw Object.assign(new Error("Nenhum identificador fornecido!"), { status: 400 })
        }

        const existOferta = await this.ofertaRepo.buscarPorId(idOferta)
        
        if(!existOferta){throw Object.assign(new Error("Oferta não encontrada"), { status: 404 })}
        
        if(existOferta.CPF !== cpf){throw Object.assign(new Error("Sem permissão para atualização dos dados"), { status: 403 })}

        const atributos = ["numeroVagas", "origem", "destino", "dataHorario"]
        const dadosValidos: Record<string, any> = {}

        for(const atributo of atributos){
            if(dados[atributo]){
                dadosValidos[atributo] = dados[atributo]
            }
        }
        if(Object.keys(dadosValidos).length === 0){
            throw Object.assign(new Error("Sem nenhum dado válido!"), { status: 400 })
        }
        await this.ofertaRepo.atualizarDados(idOferta, dadosValidos as OfertaCarona)
    }
// completo
    public async excluirOferta(idOferta:number, cpf:string): Promise<void>{
        if(!idOferta || !cpf){throw Object.assign(new Error("Nenhum identificador fornecido!"), { status: 400 })}

        const existOferta = await this.ofertaRepo.buscarPorId(idOferta)
        if(!existOferta){throw Object.assign(new Error("Oferta não encontrada"), { status: 404 })}
        if(existOferta.CPF !== cpf){throw Object.assign(new Error("Sem autorização para excluir a oferta"), { status: 403 })}

        await this.ofertaRepo.excluirOferta(idOferta)
    }
// completo
    public async filtroOfertas(filtro: Record<string, any>){
        const camposPermitidos = ["origem", "destino", "numeroVagas"]
        const filtroValido: Record<string, any> = {}

        for (const campo of camposPermitidos) {
            if (filtro[campo]) {
                filtroValido[campo] = filtro[campo]
            }
        }
        return await this.ofertaRepo.filtroOfertas(filtroValido) 

    }
// completo
    public async buscarOfertasDeUsuario(cpf:string): Promise<OfertaCarona[] | null>{
        if(!cpf){throw Object.assign(new Error("ID do usuário é obrigatório."), { status: 400 })}
        
        return await this.ofertaRepo.buscarOfertasDeUsuario(cpf)
    } 
}
