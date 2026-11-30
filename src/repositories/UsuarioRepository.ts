import db  from "../database/db.js"
import { Usuario } from "../entities/Usuario.ts";


export class UsuarioRepository {
    constructor(){}
    async cadastrarUsuario(
        CPF: string, 
        nome: string, 
        telefone: string, 
        dataNasc: string, 
        email: string, 
        senha: string, 
        cnh: string | null = null
    ): Promise<void> {
        const cadastroUsuarioQuery = `INSERT INTO usuario(CPF, nome, telefone, data_nasc, email, senha, cnh) VALUES (?, ?, ?, ?, ?, ?, ?)`;
        const valores = [CPF, nome, telefone, dataNasc, email, senha, cnh];

        await db.execute(cadastroUsuarioQuery, valores);
    }

    async buscarPorCPF(cpf: string): Promise<Usuario | null> {
        const queryBuscaUsuario = `SELECT cpf, senha, email, telefone, data_nasc as dataNasc, cnh FROM usuario WHERE CPF = ?`;

        const [row] = await db.execute(queryBuscaUsuario, [cpf]);
        const usuarios = row as Usuario[]
        
        return usuarios[0] || null

    }  

    async atualizarDados(cpf: string, dados: Record<string, any>): Promise<void> {

        const queryAtualizaDadosUser = `UPDATE usuario SET nome = ?, telefone = ?, data_nasc = ?, email = ? WHERE CPF = ?`;

        const valores = [dados.nome, dados.telefone, dados.dataNasc, dados.email, cpf];

        await db.execute(queryAtualizaDadosUser, valores);
    }

    async excluiUsuario(CPF: string): Promise<void> {
        const oi = `DELETE FROM usuario WHERE CPF = ? `;
        await db.execute(oi, [CPF]);
    }

    async filtrarMotoristas():Promise<Usuario[]>{
        const [motoristas] = await db.query(`SELECT * FROM usuario WHERE cnh IS NOT NULL`)
        const filtrados = motoristas as Usuario[] 
        return filtrados
    }

    async filtrarPassageiros():Promise<Usuario[]>{
        const [passageiros]= await db.query(`SELECT * FROM usuario WHERE cnh IS NULL`)
        const filtrados = passageiros as Usuario[] 
        return filtrados
    }

    async buscarPorEmail(email:string): Promise<Usuario | null>{
        const queryEmail = "SELECT * FROM usuario WHERE email = ?"
        const [rows] = await db.execute(queryEmail, [email])
        const usuarios = rows as Usuario[]
        return usuarios[0] || null
    }
}