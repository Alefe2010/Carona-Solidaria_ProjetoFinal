import { AvaliacaoRepository } from "../repositories/AvaliacaoRepository.ts";
import type { CorridaRepository } from "../repositories/CorridaRepository.ts";
import type { OfertaCaronaRepository } from "../repositories/OfertaRepository.ts";
import type { SolicitacaoRepository } from "../repositories/SolicitacaoRepository.ts";
import type { UsuarioRepository } from "../repositories/UsuarioRepository.ts";
import { Avaliacao } from "../entities/Avaliacao.ts"

export type TipoAvaliador = "MOTORISTA" | "PASSAGEIRO"

export class AvaliacaoService {
    private AvaliacaoRepo: AvaliacaoRepository
    private corridaRepo: CorridaRepository
    private ofertaRepo: OfertaCaronaRepository
    private solicitacaoRepo: SolicitacaoRepository
    private usuarioRepo: UsuarioRepository

    constructor(
        AvaliacaoRepo: AvaliacaoRepository,
        corridaRepo: CorridaRepository,
        ofertaRepo: OfertaCaronaRepository,
        solicitacaoRepo: SolicitacaoRepository,
        usuarioRepo: UsuarioRepository
    ) {
        this.AvaliacaoRepo = AvaliacaoRepo
        this.corridaRepo = corridaRepo
        this.ofertaRepo = ofertaRepo
        this.solicitacaoRepo = solicitacaoRepo
        this.usuarioRepo = usuarioRepo
    }

    // O tipo do avaliador é definido pelo papel dele NA CORRIDA:
    //  - dono da oferta  -> MOTORISTA, avalia um passageiro aceito na corrida
    //  - passageiro aceito -> PASSAGEIRO, avalia o motorista da oferta
    public async fazerAvaliacao(idCorrida: number, nota: number, comentario: string,
        cpfAvaliador: string, cpfAvaliado?: string): Promise<void> {

        const notaNum = Number(nota)
        if (!idCorrida || !cpfAvaliador) { throw Object.assign(new Error("Dados inválidos. Preencha todos"), { status: 400 }) }
        if (!Number.isInteger(notaNum) || notaNum < 1 || notaNum > 5) {
            throw Object.assign(new Error("A nota deve ser um número inteiro de 1 a 5"), { status: 400 })
        }
        const texto = (comentario ?? "").toString().trim()
        if (texto.length > 500) { throw Object.assign(new Error("O comentário pode ter no máximo 500 caracteres"), { status: 400 }) }

        const corrida = await this.corridaRepo.buscarPorId(idCorrida)
        if (!corrida) { throw Object.assign(new Error("Corrida não encontrada"), { status: 404 }) }

        const oferta = await this.ofertaRepo.buscarPorId(corrida.idOferta)
        if (!oferta) { throw Object.assign(new Error("Oferta da corrida não encontrada"), { status: 404 }) }

        const passageiros = await this.solicitacaoRepo.filtrarPassageirosOferta(corrida.idOferta)

        let tipoAvaliador: TipoAvaliador
        let avaliado: string

        if (oferta.CPF === cpfAvaliador) {
            tipoAvaliador = "MOTORISTA"
            if (!cpfAvaliado) { throw Object.assign(new Error("Escolha o passageiro que será avaliado"), { status: 400 }) }
            if (!passageiros.some(p => p.CPF === cpfAvaliado)) {
                throw Object.assign(new Error("Este usuário não foi passageiro da corrida"), { status: 403 })
            }
            avaliado = cpfAvaliado
        } else if (passageiros.some(p => p.CPF === cpfAvaliador)) {
            tipoAvaliador = "PASSAGEIRO"
            avaliado = oferta.CPF
        } else {
            throw Object.assign(new Error("Você não participou desta corrida"), { status: 403 })
        }

        await this.AvaliacaoRepo.criarAvaliacao(idCorrida, notaNum, texto, tipoAvaliador, avaliado)
    }

    // Avaliações recebidas pelo usuário (opcionalmente só as feitas por MOTORISTA ou PASSAGEIRO)
    public async filtrarAvaliacoes(CPF: string, tipoAvaliador?: string): Promise<Avaliacao[]> {
        const tipo = (tipoAvaliador ?? "").toUpperCase()
        if (tipo && tipo !== "MOTORISTA" && tipo !== "PASSAGEIRO") {
            throw Object.assign(new Error("Tipo inválido! Use MOTORISTA ou PASSAGEIRO"), { status: 400 })
        }
        return await this.AvaliacaoRepo.filtrarAvaliacaoUsuario(CPF, tipo || undefined)
    }

    public async mediaAvaliacoes(CPF: string, tipoAvaliador?: string): Promise<number> {
        const avaliacoes = await this.filtrarAvaliacoes(CPF, tipoAvaliador);
        let soma = 0
        let quantidadeValida = 0

        for (let i = 0; i < avaliacoes.length; i++) {
            const nota = Number(avaliacoes[i]?.nota)
            if (!Number.isNaN(nota)) {
                soma += nota
                quantidadeValida++
            }
        }

        return quantidadeValida > 0 ? soma / quantidadeValida : 0
    }

    // Corridas do usuário com as pessoas que ele pode avaliar em cada uma
    public async listarAvaliaveis(CPF: string) {
        const corridas = (await this.corridaRepo.buscarCorridasUsuario(CPF)) ?? []
        const resultado = []

        for (const corrida of corridas) {
            const oferta = await this.ofertaRepo.buscarPorId(corrida.idOferta)
            if (!oferta) continue

            let papel: TipoAvaliador
            let alvos: { CPF: string, nome: string }[] = []

            if (oferta.CPF === CPF) {
                papel = "MOTORISTA"
                const passageiros = await this.solicitacaoRepo.filtrarPassageirosOferta(corrida.idOferta)
                alvos = passageiros.map(p => ({ CPF: p.CPF, nome: p.nome }))
            } else {
                papel = "PASSAGEIRO"
                const motorista = await this.usuarioRepo.buscarPorCPF(oferta.CPF)
                alvos = [{ CPF: oferta.CPF, nome: motorista?.nome ?? "Motorista" }]
            }
            if (alvos.length === 0) continue

            resultado.push({
                idCorrida: corrida.idCorrida,
                origem: oferta.origem,
                destino: oferta.destino,
                dataHorario: oferta.dataHorario,
                papel,
                alvos
            })
        }
        return resultado
    }
}
