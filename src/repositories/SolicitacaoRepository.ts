import {SolicitacaoCarona} from "../entities/SolicitacaoCarona.ts"
import db from "../database/db.js"
import type { RowDataPacket } from "mysql2";

export interface SolicitacaoRow extends RowDataPacket {
    id_solicitacao: number;
    qtdVaga: number;
    horario: string;
    idOferta: number;
    CPF: string;
    status: string;
}

export class SolicitacaoRepository {
    constructor(){}
    async cadastrarSolicitacao(qtdVaga: number, horario: string, idOferta: number, cpf: string, status: string = "PENDENTE"): Promise<void> {
        const queryCadastro = `INSERT INTO solicitacao (qtdVaga, horario, idOferta, CPF, status) VALUES (?, ?, ?, ?, ?)`;
        const valores = [qtdVaga, horario, idOferta, cpf, status];

        await db.execute(queryCadastro, valores);
    }

    async buscarPorId(id_solicitacao: number): Promise<SolicitacaoCarona | null> {
        const queryBusca = `SELECT * FROM solicitacao WHERE id_solicitacao = ?`;
        const [rows] = await db.execute(queryBusca, [id_solicitacao]);

        const resultado = rows as any[];
        if (!resultado[0]) return null;

        const row = resultado[0];
        return new SolicitacaoCarona(
            row.qtdVaga,
            row.horario,
            row.idOferta,
            row.CPF,
            row.status,
            row.id_solicitacao
        );
    }

    public async buscarSolicitacoesPorOferta(idOferta: number): Promise<SolicitacaoCarona[]> {
        const query = `SELECT * FROM solicitacao WHERE idOferta = ?`;
        const [rows] = await db.execute<SolicitacaoRow[]>(query, [idOferta]);

        return rows.map(
            (row) => new SolicitacaoCarona(
                row.qtdVaga,
                row.horario,
                row.idOferta,
                row.CPF,
                row.status,
                row.id_solicitacao
            )
        );
    }
    public async filtrarSolicitacoesAceitas(idOferta: number): Promise<SolicitacaoCarona[]> {
        const query = `SELECT * FROM solicitacao WHERE idOferta = ? AND status = 'ACEITA'`;
        const [rows] = await db.execute<SolicitacaoRow[]>(query, [idOferta]);

        return rows.map(
            (row) => new SolicitacaoCarona(
                row.qtdVaga,
                row.horario,
                row.idOferta,
                row.CPF,
                row.status,
                row.id_solicitacao
            )
        );
    }
   // Busca pelo CPF do passageiro e ID da oferta. Verifica se aquele passageiro específico já pediu vaga naquela carona.
   //Para não fa
    async buscarPorUsuarioEOferta(cpf: string, idOferta: number): Promise<SolicitacaoCarona | null> {
        const query = `SELECT * FROM solicitacao WHERE CPF = ? AND idOferta = ?`;
        const [rows] = await db.execute(query, [cpf, idOferta]);
        const resultado = rows as SolicitacaoCarona[];
        return resultado[0] ?? null;
    }
    //Busca pelo CPF do passageiro. Traz todos os pedidos que ele enviou para diferentes ofertas de carona
    public async buscarPorUsuario(cpf: string): Promise<SolicitacaoCarona[]> {
        const query = `SELECT * FROM solicitacao WHERE CPF = ?`;
        const [rows] = await db.execute<SolicitacaoRow[]>(query, [cpf]);
        return rows.map(
            (row) =>
                new SolicitacaoCarona(
                    row.qtdVaga,
                    row.horario,
                    row.idOferta,
                    row.CPF,
                    row.status,
                    row.id_solicitacao
                )
        );
    }
    public async atualizarDados(id_solicitacao: number, dados: Record<string, any>): Promise<void> {
        const oi = `UPDATE solicitacao SET qtdVaga = ?, horario = ? WHERE id_solicitacao = ?`;
        const valores = [dados.qtdVaga, dados.horario, id_solicitacao];

        await db.execute(oi, valores);
    }

    public async excluirSolicitacao(id_solicitacao: number): Promise<void> {
        const oi = `DELETE FROM solicitacao WHERE id_solicitacao = ?`;
        
        await db.execute(oi, [id_solicitacao]);
    }
    async atualizarStatus(id_solicitacao: number, status: string): Promise<void> {
        const query = `UPDATE solicitacao SET status = ? WHERE id_solicitacao = ?`;
        await db.execute(query, [status, id_solicitacao]);
    }
    public async filtrarPorHorario(horario: string): Promise<SolicitacaoCarona[]> {
        const busca = `SELECT * FROM solicitacao WHERE horario = ?`;
        const [rows] = await db.execute(busca, [horario]);
        const resultado = rows as SolicitacaoCarona[]
        return resultado;
    }
}
