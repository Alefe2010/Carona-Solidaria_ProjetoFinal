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
        const cadastroUsuarioQuery = `INSERT INTO usuario(CPF, nome, telefone, dataNasc, email, senha, cnh) VALUES (?, ?, ?, ?, ?, ?, ?)`;
        const valores = [CPF, nome, telefone, dataNasc, email, senha, cnh];

        await db.execute(cadastroUsuarioQuery, valores);
    }

    async buscarPorCPF(cpf: string): Promise<Usuario | null> {
        const queryBuscaUsuario = `SELECT CPF, nome, senha, email, telefone, dataNasc, cnh FROM usuario WHERE CPF = ?`;

        const [row] = await db.execute(queryBuscaUsuario, [cpf]);
        const usuarios = row as Usuario[]
        
        return usuarios[0] || null

    }  
    async atualizarDados(cpf: string, dados: Record<string, any>): Promise<void> {
        const colunas: Record<string, string> = {nome: "nome", telefone: "telefone", dataNasc: "dataNasc", email: "email", senha: "senha", cnh: "cnh"};
        const chaves = Object.keys(dados).filter(chave => chave in colunas);
        if(chaves.length === 0){return}
        const query = `UPDATE usuario SET ${chaves.map(chave => `${colunas[chave]} = ?`).join(", ")} WHERE CPF = ?`;
        await db.execute(query, [...chaves.map(chave => dados[chave]), cpf]);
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