
import { PontoEncontro } from "../entities/PontoEncontro.ts"

import { PontoEncontroRepository } from "../repositories/PontoEncontroRepository.ts"

export class PontoEncontroService {
    private pontoRepo: PontoEncontroRepository

    constructor(pontoRepo: PontoEncontroRepository) {
        this.pontoRepo = pontoRepo
    }

    async cadastrarPonto(rua: string, bairro: string, pontoReferencia: string): Promise<void> {
        if (!rua || !bairro || !pontoReferencia) {
            throw new Error("dados invalidos ou faltando")
        }
        await this.pontoRepo.cadastrarPonto(rua, bairro, pontoReferencia)
    }


    async buscarPorId(idPonto_encontro: number): Promise<PontoEncontro | null> {
        if (!idPonto_encontro || idPonto_encontro <= 0) {
            throw new Error("id invalido!")
        }
        return await this.pontoRepo.buscarPorId(idPonto_encontro)
    }
    async buscarPontos(): Promise<PontoEncontro[]> {
        return await this.pontoRepo.buscarPontos()
    }

    async atualizarPonto(idPonto_encontro: number, rua: string, bairro: string, pontoReferencia: string): Promise<void> {
        if (!idPonto_encontro || idPonto_encontro <= 0) {
            throw new Error("idinvalido")
        }

        if (!rua || !bairro || !pontoReferencia) {
            throw new Error("dados invalidos ou faltando")
        }

        await this.pontoRepo.atualizarPonto(idPonto_encontro, rua, bairro, pontoReferencia)
    }

    async excluirPonto(idPonto_encontro: number): Promise<void> {
        if (!idPonto_encontro || idPonto_encontro <= 0) {
            throw new Error("id invalido")
        }

        await this.pontoRepo.excluirPonto(idPonto_encontro)
    }
}