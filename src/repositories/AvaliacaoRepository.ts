import db from "../database/db.js"
import type {Avaliacao} from "../entities/Avaliacao.ts"; 

export class AvaliacaoRepository{
    constructor(){}

    async criarAvaliacao(id_corrida: number, nota: number, comentario: string, tipoAvaliador: string, CPF: string): Promise<void> {
        const query = `INSERT INTO AVALIACAO (idCorrida, nota, comentario, tipoAvaliador, CPF) VALUES (?, ?, ?, ?, ?)`;
        const valores = [id_corrida, nota, comentario, tipoAvaliador, CPF];

        await db.execute(query, valores);
    }

    async buscarPorId(id_avaliacao: number): Promise<Avaliacao | null> {
        const busca = `SELECT * FROM AVALIACAO WHERE idAvaliacao = ?`;
        const [resultado] = await db.execute(busca, [id_avaliacao]);

        const linhas = resultado as Avaliacao[];
        return linhas[0] || null;
    }

    async filtrarAvaliacaoUsuario(CPF: string): Promise<Avaliacao[]> {
        const busca = `SELECT * FROM AVALIACAO WHERE CPF = ?`;
        const [resultado] = await db.execute(busca, [CPF]);

        return resultado as Avaliacao[];
    }
}
