import db from "../database/db.js"
import { PontoEncontro } from "../entities/PontoEncontro.ts"

export class PontoEncontroRepository{
    constructor(){}
    async cadastrarPonto(rua: string, bairro: string, pontoReferencia:string):Promise<void>{
        const query =  "INSERT INTO pontoEncontro(bairro, rua, ponto_referencia) VALUES (?, ?, ?)"

        const dados = [bairro, rua ,pontoReferencia]

             await db.execute(query,dados)
    }
    async buscarPorId(idPonto_encontro:number):Promise<PontoEncontro>{
        const query = "SELECT * FROM pontoEncontro WHERE idPonto_encontro = ?"

        const dados = [idPonto_encontro]

        const [consulta]:any = await db.execute(query,dados)

         return consulta[0] || null
    
    }
    async buscarPontos():Promise<PontoEncontro[]>{
        const query = "SELECT * FROM PontoEncontro"
    
        const [consulta]:any = await db.execute(query)
           return consulta 

    }
    async atualizarPonto(idPonto_encontro: number,rua: string,bairro: string,pontoReferencia: string): Promise<void>{
        const query = ` UPDATE pontoEncontro SET rua = ?, bairro = ?, ponto_referencia = ? WHERE idPonto_encontro = ? `

         const dados = [rua, bairro, pontoReferencia, idPonto_encontro]

            await db.execute(query, dados)
    }
    async excluirPonto(idPonto_encontro:number):Promise<void>{
        const query = "DELETE FROM pontoEncontro WHERE idPonto_encontro = ?"
        const dados = [idPonto_encontro]
        await db.execute(query, dados)
    }
}