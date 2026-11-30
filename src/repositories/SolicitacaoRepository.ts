import {SolicitacaoCarona} from "../entities/SolicitacaoCarona.ts"
import db from "../database/db.js"
import type { Usuario } from "../entities/Usuario.ts";

export class SolicitacaoRepository {
    constructor(){}

    async cadastrarSolicitacao(horario: string, idPontoEncontro: number, idOferta: number, CPF: string): Promise<void> {
        const queryCadastro = `INSERT INTO SOLICITACAO (horario, idPontoEncontro, idOferta, CPF) VALUES (?, ?, ?, ?)`;
        const valores = [horario, idPontoEncontro, idOferta, CPF];

        await db.execute(queryCadastro, valores);
    }

    async buscarPorId(id_solicitacao: number): Promise<SolicitacaoCarona | null> {
        const queryBusca = `SELECT * FROM solicitacao WHERE idSolicitacao = ?`;
        const [resultado] = await db.execute(queryBusca, [id_solicitacao]);

        const solicitacao = resultado as SolicitacaoCarona[];
        return solicitacao[0] || null;
    }

    public async atualizarDados(idSolicitacao: number, dados: Record<string, any>): Promise<void> {
        let oi = `UPDATE solicitacao SET `;
        const keys = Object.keys(dados)
        const values = Object.values(dados)
        values.push(idSolicitacao)

        if(keys.length > 0){
            oi += keys.map(chave => `${chave} = ?`).join(", ") + " WHERE idSolicitacao = ?"
        }

        await db.execute(oi, values);
    }

    public async excluirSolicitacao(idSolicitacao: number): Promise<void> {
        await db.execute('DELETE FROM solicitacao WHERE idSolicitacao = ?', [idSolicitacao])
    }

    public async buscarSolicitacoesAceitas(idOferta: number): Promise<SolicitacaoCarona[]>{
        const querySolAceitas = 'SELECT * FROM solicitacao WHERE idOferta = ? AND situacao = "ACEITA"'
        const [rows] = await db.execute(querySolAceitas, [idOferta])
        const solicitacoes = rows as SolicitacaoCarona[]
        return solicitacoes
    }
    public async mudarSituacaoAceito(idSolicitacao: number): Promise<void>{
        const queryMudarSitAceito = 'UPDATE solicitacao SET situacao = "ACEITA" WHERE idSolicitacao = ?'
        await db.execute(queryMudarSitAceito, [idSolicitacao])
    }

    public async mudarSituacaoNegado(idSolicitacao: number): Promise<void>{
        const queryMudarSitNeg = 'UPDATE solicitacao SET situacao = "NEGADA" WHERE idSolicitacao = ?'
        await db.execute(queryMudarSitNeg, [idSolicitacao])
    }

    public async buscarSolicitacoesUsuario(cpf:string): Promise<SolicitacaoCarona[]|null>{
        const busca = "SELECT * FROM solicitacao WHERE CPF = ?"
        const [rows] = await db.execute(busca, [cpf])
        const solicitacoes = rows as SolicitacaoCarona[]
        return solicitacoes || null

    }

    public async buscarSolicitacoesOferta(idOferta:number): Promise<SolicitacaoCarona[] | null>{
    
        const busca = "SELECT * FROM solicitacao WHERE idOferta = ?"
        const [rows] = await db.execute(busca, [idOferta])
        const solicitacoes = rows as SolicitacaoCarona[]
        return solicitacoes || null

    }
    public async filtrarPassageirosOferta(idOferta: number): Promise<Usuario[]>{
        const queryFiltro = `SELECT us.CPF, us.nome, us.email FROM solicitacao AS sol INNER JOIN usuario AS us ON sol.CPF = us.CPF WHERE sol.idOferta = ? AND sol.situacao = 'ACEITA'`

        const [rows] = await db.execute(queryFiltro, [idOferta])
        const usuarios = rows as Usuario[]
        return usuarios
    }

}
