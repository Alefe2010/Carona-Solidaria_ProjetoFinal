import { OfertaCarona } from "../entities/OfertaCarona.ts";
import db from "../database/db.js";


export class OfertaCaronaRepository {
    constructor(){}
    // SELECT idOferta, numeroVagas, origem, destino, dataHorario AS dataHora, dataHorario, placa, CPF AS idMotorista, CPF FROM ofertaCarona
    async cadastrarOferta(numeroVaga: number, origem: string, destino: string, dataHora: string ,  CPF: string, placa:string): Promise<void> {
        const queryCadOferta = 'INSERT INTO ofertaCarona (numeroVagas, origem, destino, dataHorario, CPF, placa) VALUES (?, ?, ?, ?, ?, ?)';
        const valores = [numeroVaga, origem, destino, dataHora, CPF, placa];

        await db.execute(queryCadOferta, valores);
    }
    async buscarOfertas(): Promise<OfertaCarona[] | null>{
        const queryBusca = "SELECT oc.idOferta, v.placa, v.modelo, v.cor, oc.numeroVagas, oc.origem, oc.destino, oc.dataHorario AS dataHora, oc.dataHorario, oc.CPF AS idMotorista, oc.CPF FROM ofertaCarona AS oc INNER JOIN veiculo AS v ON oc.placa = v.placa";
        const [rows] = await db.execute(queryBusca)
        const ofertas = rows as OfertaCarona[]
        return ofertas || null
    }

    async buscarPorId(idOferta: number): Promise<OfertaCarona | null> {
        const busca = "SELECT idOferta, numeroVagas, origem, destino, dataHorario AS dataHora, dataHorario, placa, CPF AS idMotorista, CPF FROM ofertaCarona WHERE idOferta = ?";
        const [rows] = await db.execute(busca, [idOferta]);
        const ofertas = rows as OfertaCarona[]
        return ofertas[0] || null;
    }

    async atualizarDados(id_oferta: number, dados: Record<string, any>): Promise<void> {
        const colunas: Record<string, string> = {numeroVagas: "numeroVagas", origem: "origem", destino: "destino", dataHora: "dataHorario", dataHorario: "dataHorario"};
        const chaves = Object.keys(dados).filter(chave => chave in colunas);
        if(chaves.length === 0){return}

        const busca = `UPDATE ofertaCarona SET ${chaves.map(chave => `${colunas[chave]} = ?`).join(", ")} WHERE idOferta = ?`;
        const valores = [...chaves.map(chave => dados[chave]), id_oferta];

        await db.execute(busca, valores);
    }

    public async excluirOferta(idOferta: number): Promise<void> {
        const busca = 'DELETE FROM ofertaCarona WHERE idOferta = ?';
        await db.execute(busca, [idOferta]);
    }

    async filtroOfertas(filtro:Record<string, any>): Promise<OfertaCarona[] | null>{
        let queryFiltroOferta = "SELECT oc.idOferta, v.placa, v.modelo, v.cor, oc.* FROM ofertaCarona AS oc INNER JOIN veiculo AS v ON oc.placa = v.placa"
        const chaves = Object.keys(filtro)
        const valores = Object.values(filtro)

        if(chaves.length > 0){
            queryFiltroOferta += " WHERE " + chaves.map(chave => `oc.${chave} = ?`).join(" AND ")
        }

        try {
            const [rows] = await db.execute(queryFiltroOferta, valores)
            const ofertas = rows as OfertaCarona[]
            if(ofertas.length === 0) return null
            return ofertas
        
        } catch (error) {
            throw new Error("deu b.o: " + error)
        }
        

    }
    async buscarOfertasDeUsuario(idUsuario: string): Promise<OfertaCarona[] | null>{

        let queryBuscaOfertasUser = "SELECT idOferta, numeroVagas, origem, destino, dataHorario AS dataHora, dataHorario, placa, CPF AS idMotorista, CPF FROM ofertaCarona WHERE CPF = ?"
        const [rows] = await db.execute(queryBuscaOfertasUser, [idUsuario])
        const ofertas = rows as OfertaCarona[]
        return ofertas || null

    }
}