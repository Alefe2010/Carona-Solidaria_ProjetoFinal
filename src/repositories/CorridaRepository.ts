import  db  from "../database/db.js";
import type { Corrida } from "../entities/Corrida.ts"

export class CorridaRepository {
    public async cadastrarCorrida( idOferta: number): Promise<void> {
        const busca = `INSERT INTO corrida (idOferta) values (?)`
        const valores = [idOferta]

        await db.execute(busca, valores)
    }
    public async buscarPorId(idCorrida: number): Promise<Corrida | null> {
        const busca = `SELECT * FROM corrida WHERE idCorrida = ?`
        const [resultado] = await db.execute(busca, [idCorrida])
        const linhas = resultado as Corrida[]

        return linhas[0] || null
    }
    public async finalizarCorrida(idCorrida: number): Promise<void> {
        const busca = `DELETE FROM corrida WHERE idCorrida = ?`
        const [resultado] = await db.execute(busca, [idCorrida])
        if(!resultado){
            throw new Error("Corrida não encontrada!")
        }
    }
    public async buscarCorridasUsuario(cpf:string): Promise<Corrida[] | null>{
        const busca = "SELECT DISTINCT c.* FROM corrida c JOIN ofertaCarona o ON o.idOferta = c.idOferta LEFT JOIN solicitacao s ON s.idOferta = c.idOferta AND s.situacao = 'ACEITA' WHERE o.CPF = ? OR s.CPF = ?"

        const [rows] = await db.execute(busca, [cpf, cpf])
        const corridas = rows as Corrida[]
        return corridas || null
    }

    // Corridas do usuário (motorista OU passageiro aceito) já com os dados da tela "Minhas corridas".
    // Uma linha por corrida: o ponto de encontro é o do próprio usuário (passageiro); para o motorista fica nulo.
    public async buscarCorridasUsuarioDetalhadas(cpf: string): Promise<Record<string, any>[]> {
        const busca = `
            SELECT c.idCorrida, c.idOferta, c.situacao, c.dataHoraFinal,
                   o.origem, o.destino, o.dataHorario,
                   u.nome AS nomeMotorista, v.modelo, v.cor,
                   pe.rua, pe.bairro, pe.pontoReferencia
            FROM corrida c
            JOIN ofertaCarona o ON o.idOferta = c.idOferta
            JOIN usuario u ON u.CPF = o.CPF
            LEFT JOIN veiculo v ON v.placa = o.placa
            LEFT JOIN solicitacao s ON s.idOferta = c.idOferta AND s.situacao = 'ACEITA' AND s.CPF = ?
            LEFT JOIN pontoEncontro pe ON pe.idPontoEncontro = s.idPontoEncontro
            WHERE o.CPF = ? OR s.CPF = ?
            ORDER BY o.dataHorario DESC`
        const [rows] = await db.execute(busca, [cpf, cpf, cpf])
        return rows as Record<string, any>[]
    }
}
