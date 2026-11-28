import {Usuario} from "../entities/Usuario.ts"
import type { UsuarioRepository } from "../repositories/UsuarioRepository.ts"

type TipoUsuario = "motorista" | "passageiro"

export class UsuarioService {
    private usuarioRepo: UsuarioRepository
    constructor(
        usuarioRepo: UsuarioRepository
    ){ this.usuarioRepo = usuarioRepo}

    public async cadastrarUsuario(
        CPF: string,
        nome: string, 
        telefone: string, 
        dataNasc: string, 
        email: string, 
        senha: string, 
        cnh: string | null = null
    ): Promise<void> {
        await this.usuarioRepo.cadastrarUsuario(CPF, nome, telefone, dataNasc, email, senha, cnh || null)
    }
    public async buscarPorCPF(CPF: string): Promise<Usuario | null> {
        if(!CPF){
            throw Object.assign(new Error("Nenhum CPF foi fornecido"), { status: 400 })
        } 
        const usuario = await this.usuarioRepo.buscarPorCPF(CPF)
        return usuario || null
    }
    public async atualizarDados(CPF: string, dados: Record<string, any>, cpfLogado: string): Promise<void> {
        if(!CPF || !cpfLogado){
            throw Object.assign(new Error("Nenhum identificador fornecido!"), { status: 400 })
        }
        if(CPF !== cpfLogado){throw Object.assign(new Error("Sem permissão para atualização dos dados"), { status: 403 })}

        const existUsuario = await this.usuarioRepo.buscarPorCPF(CPF)
        if(!existUsuario){throw Object.assign(new Error("Usuário não encontrado"), { status: 404 })}

        const atributos = ["nome", "telefone", "dataNasc", "email", "senha", "cnh"]
        const dadosValidos: Record<string, any> = {}

        for(const atributo of atributos){
            if(dados[atributo]){
                dadosValidos[atributo] = dados[atributo]
            }
        }
        if(Object.keys(dadosValidos).length === 0){
            throw Object.assign(new Error("Sem nenhum dado válido!"), { status: 400 })
        }
        await this.usuarioRepo.atualizarDados(CPF, dadosValidos)
    }
    public async excluirUsuario(CPF: string, cpfLogado: string): Promise<void> {
        if(!CPF || !cpfLogado){throw Object.assign(new Error("Campo inválido! Adicione um cpf"), { status: 400 })}
        if(CPF !== cpfLogado){throw Object.assign(new Error("Sem autorização para excluir o usuário"), { status: 403 })}

        const existUsuario = await this.usuarioRepo.buscarPorCPF(CPF)
        if(!existUsuario){throw Object.assign(new Error("Usuário não encontrado"), { status: 404 })}

        await this.usuarioRepo.excluiUsuario(CPF)
    }
    public async buscarPorEmail(email: string): Promise<Usuario | null> {
        if(!email){
            throw Object.assign(new Error("Nenhum CPF foi fornecido"), { status: 400 })
        }
        const usuario = await this.usuarioRepo.buscarPorEmail(email)
        return usuario || null
    }
    public async filtrarPorTipo(tipo: TipoUsuario) {
        if (tipo === "motorista") {
            return await this.usuarioRepo.filtrarMotoristas();
        }

        if (tipo === "passageiro") {
            return await this.usuarioRepo.filtrarPassageiros();
        }

        throw Object.assign(new Error("Tipo inválido! Informe 'motorista' ou 'passageiro'."), { status: 400 });
    }
}