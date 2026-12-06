import db from "../database/db.js"
import type {Avaliacao} from "../entities/Avaliacao.ts"; 

export class AvaliacaoRepository{
    constructor(){}

    // CPF = usuário que está sendo avaliado
    async criarAvaliacao(id_corrida: number, nota: number, comentario: string, tipoAvaliador: string, id_usuario: string): Promise<void> {
        const oi = `INSERT INTO avaliacao (idCorrida, nota, comentario, tipoAvaliador, CPF) VALUES (?, ?, ?, ?, ?)`;
        const valores = [id_corrida, nota, comentario, tipoAvaliador, id_usuario];

        await db.execute(oi, valores);
    }

    async buscarPorId(id_avaliacao: number): Promise<Avaliacao | null> {
        const busca = `SELECT * FROM avaliacao WHERE idAvaliacao = ?`;
        const [resultado] = await db.execute(busca, [id_avaliacao]);

        const linhas = resultado as Avaliacao[];
        return linhas[0] || null;
    }

    // Avaliações recebidas pelo usuário. "tipoAvaliador" (opcional) filtra por quem avaliou.
    async filtrarAvaliacaoUsuario(id_usuario: string, tipoAvaliador?: string): Promise<Avaliacao[]> {
        let busca = `SELECT * FROM avaliacao WHERE CPF = ?`;
        const valores: any[] = [id_usuario];
        if (tipoAvaliador) {
            busca += ` AND tipoAvaliador = ?`;
            valores.push(tipoAvaliador);
        }
        busca += ` ORDER BY idCorrida DESC`;
        const [resultado] = await db.execute(busca, valores);

        return resultado as Avaliacao[];
    }
}
