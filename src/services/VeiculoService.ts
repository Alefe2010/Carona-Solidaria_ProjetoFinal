import { Veiculo } from "../entities/Veiculo.ts"
import { VeiculoRepository } from "../repositories/VeiculoRepository.ts"
export default class VeiculoService{

    private veiculoRepo: VeiculoRepository
    
    constructor(veiculoRepo: VeiculoRepository){
        this.veiculoRepo = veiculoRepo
    }
    
    public async cadastrarVeiculo(
        placa:string, cor:string, modelo: string, qntdAcentos: number, CPF:string
    ): Promise<void>{

        if(!placa || !cor || !modelo || !qntdAcentos|| !CPF){
            throw Object.assign(new Error("Campos inválidos ou faltando"), { status: 400 })
        }

        await this.veiculoRepo.cadastrarVeiculo(placa, cor, modelo, qntdAcentos, CPF)    
    }

    public async buscarVeiculos(): Promise<Veiculo[] | null>{
        return await this.veiculoRepo.buscarVeiculos()
    }

    public async buscarPorId(placa:string): Promise<Veiculo | null>{
        if(!placa){
            throw Object.assign(new Error("Nenhum identificador fornecido!"), { status: 400 })
        }
        return await this.veiculoRepo.buscarPorId(placa)

    }

    public async atualizarDados(placa:string, dados: Record<string, any>, CPF:string): Promise<void>{
        if(!placa || !CPF){
            throw Object.assign(new Error("Nenhum identificador fornecido!"), { status: 400 })
        }

        const existVeiculo = await this.veiculoRepo.buscarPorId(placa)
        if(!existVeiculo){throw Object.assign(new Error("Veículo não encontrado"), { status: 404 })}

        const veiculosUsuario = await this.veiculoRepo.buscarVeiculosUsuario(CPF)
        if(!veiculosUsuario?.some(veiculo => veiculo.placa === placa)){throw Object.assign(new Error("Sem permissão para atualização dos dados"), { status: 403 })}

        const atributos = ["placa", "cor", "modelo", "qtd_acentos"]
        const dadosValidos: Record<string, any> = {}

        for(const atributo of atributos){
            if(dados[atributo]){
                dadosValidos[atributo] = dados[atributo]
            }
        }
        if(Object.keys(dadosValidos).length === 0){
            throw Object.assign(new Error("Sem nenhum dado válido!"), { status: 400 })
        }
        await this.veiculoRepo.atualizarDados(placa, dadosValidos)
    }

    public async excluirVeiculo(placa:string, CPF:string): Promise<void>{
        if(!placa || !CPF){throw Object.assign(new Error("Nenhum identificador fornecido!"), { status: 400 })}

        const existVeiculo = await this.veiculoRepo.buscarPorId(placa)
        if(!existVeiculo){throw Object.assign(new Error("Veículo não encontrado"), { status: 404 })}

        const veiculosUsuario = await this.veiculoRepo.buscarVeiculosUsuario(CPF)
        
        if(!veiculosUsuario?.some(veiculo => veiculo.placa === placa)){throw Object.assign(new Error("Sem autorização para excluir o veículo"), { status: 403 })}

        await this.veiculoRepo.excluirVeiculo(placa)
    }

    public async buscarVeiculosUsuario(CPF:string): Promise<Veiculo[] | null>{
        if(!CPF){throw Object.assign(new Error("Sem identificador do usuário para buscar"), { status: 400 })}
        return await this.veiculoRepo.buscarVeiculosUsuario(CPF)
    }
}