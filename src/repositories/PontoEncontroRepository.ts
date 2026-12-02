import db from "../database/db.js"
import { PontoEncontro } from "../entities/PontoEncontro.ts"

export class PontoEncontroRepository{
    constructor(){}
    async cadastrarPonto(rua: string, bairro: string, pontoReferencia:string):Promise<void>{
        const query =  "INSERT INTO pontoEncontro(bairro, rua, pontoReferencia) VALUES (?, ?, ?)"

        const dados = [bairro, rua ,pontoReferencia]

             await db.execute(query,dados)
    }
    async buscarPorId(idPonto_encontro:number):Promise<PontoEncontro>{
        const query = "SELECT * FROM pontoEncontro WHERE idPontoEncontro = ?"

        const dados = [idPonto_encontro]

        const [consulta]:any = await db.execute(query,dados)

         return consulta[0] || null
    
    }
    async buscarPontos():Promise<PontoEncontro[]>{
        const query = "SELECT * FROM pontoEncontro"
    
        const [consulta]:any = await db.execute(query)
           return consulta 

    }
    async atualizarPonto(idPonto_encontro: number,rua: string,bairro: string,pontoReferencia: string): Promise<void>{
        const query = ` UPDATE pontoEncontro SET rua = ?, bairro = ?, pontoReferencia = ? WHERE idPontoEncontro = ? `

         const dados = [rua, bairro, pontoReferencia, idPonto_encontro]

            await db.execute(query, dados)
    }
    async excluirPonto(idPonto_encontro:number):Promise<void>{
        const query = "DELETE FROM pontoEncontro WHERE idPontoEncontro = ?"
        const dados = [idPonto_encontro]
        await db.execute(query, dados)
    }
}