import { AvaliacaoRepository } from "../repositories/AvaliacaoRepository.ts";
import { Avaliacao } from "../entities/Avaliacao.ts"

export class AvaliacaoService {
    private AvaliacaoRepo: AvaliacaoRepository
    constructor(
        AvaliacaoRepo: AvaliacaoRepository,
    ) {
        this.AvaliacaoRepo = AvaliacaoRepo 
    }
    public async fazerAvaliacao(idCorrida: number, nota: number, 
    comentario: string, tipoAvaliador: string, CPF: string): Promise<void> {
        await this.AvaliacaoRepo.criarAvaliacao(idCorrida, nota, comentario, tipoAvaliador, CPF)
    }
    public async filtrarAvaliacoes(CPF: string): Promise<Avaliacao[]> {
        const avaliacoes = await this.AvaliacaoRepo.filtrarAvaliacaoUsuario(CPF)
        return avaliacoes
    }
    public async mediaAvaliacoes(CPF: string): Promise<Number> {
        const avaliacoes = await this.filtrarAvaliacoes(CPF);      
        let soma = 0
        let quantidadeValida = 0

        for (let i = 0; i < avaliacoes.length; i++) {
            const avaliacao = avaliacoes[i]?.nota
            if (avaliacao !== undefined) {
                soma += avaliacao
                quantidadeValida++
            }
        }

        const media = quantidadeValida > 0 ? soma / quantidadeValida : 0
        return media
    }
}
