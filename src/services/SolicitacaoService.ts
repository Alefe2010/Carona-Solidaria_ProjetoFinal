import { SolicitacaoCarona } from "../entities/SolicitacaoCarona.ts"
import type { OfertaCaronaRepository } from "../repositories/OfertaRepository.ts"
import { SolicitacaoRepository } from "../repositories/SolicitacaoRepository.ts"
import type { UsuarioRepository } from "../repositories/UsuarioRepository.ts"
import type { Usuario } from "../entities/Usuario.ts"

// Alefe, eu to aplicando aqui as regras de negocios e verificações para esse negocio nao virar bagunça. 
// Coloquei os repositorios de usuario e oferta pois na rota da api, se alguem colocar algum id falso, o negocio pode dar erro. 
// Precisa verificar tbm se o usuario que faz a solicitação é diferente de quem fez a oferta

export class SolicitacaoService {
    private solicitacaoRepo: SolicitacaoRepository
    private usuarioRepo: UsuarioRepository
    private ofertaRepo: OfertaCaronaRepository
    //private ofertaService: OfertaService ---> caso o rubens responda meu email e diga que sim
    // private usuarioService: UsuarioService
    constructor(
        solicitacaoRepo: SolicitacaoRepository,
        usuariroRepo: UsuarioRepository,
        ofertarepo: OfertaCaronaRepository
        // ofertaService: OfertaService
        // usuarioService: UsuarioService

    ) {
        this.solicitacaoRepo = solicitacaoRepo
        this.usuarioRepo = usuariroRepo
        this.ofertaRepo = ofertarepo
        // this.ofertaService = ofertaService
        // this.usuarioService = usuarioService
    }
    public async cadastrarSolicitacao(qtdVaga: number, horario: string, idOferta: number, cpf: string): Promise<void> {
        if (!qtdVaga || !cpf || !horario || !idOferta) {
            throw new Error("Dados inválidos. Preencha todos os campos.");
        }
        const existUser = await this.usuarioRepo.buscarPorCPF(cpf);
        if (!existUser) {
            throw new Error("Usuário não encontrado.");
        }
        const existOffer = await this.ofertaRepo.buscarPorId(idOferta);
        if (!existOffer) {
            throw new Error("Não existe uma oferta com este motorista!");
        }
        if (existOffer.cpfUsuario === cpf) {
            throw new Error("Você não pode solicitar uma vaga na sua própria carona!");
        }

        if (existOffer.numeroVagas <= 0) {
            throw new Error("Esta carona não possui mais vagas disponíveis.");
        }
        //Evitar que o mesmo passageiro solicite a mesma carona duas vezes
        const solicitacaoExistente = await this.solicitacaoRepo.buscarPorUsuarioEOferta(cpf, idOferta);
        if (solicitacaoExistente) {
            throw new Error("Você já solicitou vaga nesta carona.");
        }

        // Salva a solicitação no banco 
        await this.solicitacaoRepo.cadastrarSolicitacao(
            qtdVaga,
            horario,
            idOferta,
            cpf,
            "PENDENTE"
        );
    }
   public async buscarSolicitacoesRecebidas(idOferta: number, cpfMotorista?: string): Promise<SolicitacaoCarona[]> {
        if (!idOferta) {
            throw new Error("O ID da oferta é obrigatório para buscar as solicitações.");
        }
        const oferta = await this.ofertaRepo.buscarPorId(idOferta);
        if (!oferta) {
            throw new Error("Oferta de carona não encontrada.");
        }
        //garante que apenas o motorista dono da carona veja os pedidos
        if (cpfMotorista && oferta.cpfUsuario !== cpfMotorista) {
            throw new Error("Sem autorização para visualizar as solicitações desta carona.");
        }

        return await this.solicitacaoRepo.buscarSolicitacoesPorOferta(idOferta);
    }
    public async buscarSolicitacoesPorUsuario(cpf: string): Promise<SolicitacaoCarona[]> {
        if (!cpf) {
            throw new Error("O CPF do usuário é obrigatório para buscar suas solicitações.");
        }

        const existUser = await this.usuarioRepo.buscarPorCPF(cpf);
        if (!existUser) {
            throw new Error("Usuário não encontrado.");
        }

        return await this.solicitacaoRepo.buscarPorUsuario(cpf);
    }

    // Filtra apenas as solicitações com status 'ACEITA'
    public async filtrarSolicitacoesAceitas(idOferta: number): Promise<SolicitacaoCarona[]> {
        if (!idOferta) {
            throw new Error("O ID da oferta é obrigatório para filtrar as solicitações.");
        }

        const oferta = await this.ofertaRepo.buscarPorId(idOferta);
        if (!oferta) {
            throw new Error("Oferta de carona não encontrada.");
        }

        return await this.solicitacaoRepo.filtrarSolicitacoesAceitas(idOferta);
    }
    public async buscarPorId(idSolicitacao: number): Promise<SolicitacaoCarona>{
        if(!idSolicitacao){throw new Error("Não é possível buscar a solicitação")}
        const solicitacao: SolicitacaoCarona | null = await this.solicitacaoRepo.buscarPorId(idSolicitacao)
        if(!solicitacao){throw new Error("Não existe uma solicitação com este id")}
        return solicitacao
    }
    public async atualizarDados(idSolicitacao: number, dados: { qtdVaga?: number; horario?: string }, cpf: string): Promise<void> {
        const existSol = await this.buscarPorId(idSolicitacao);

        if (existSol.cpfUsuario !== cpf) {
            throw new Error("Sem autorização para editar esta solicitação.");
        }
        if (existSol.status !== "PENDENTE") {
            throw new Error("Só é possível editar solicitações pendentes.");
        }

        await this.solicitacaoRepo.atualizarDados(idSolicitacao, {
            qtdVaga: dados.qtdVaga ?? existSol.qtdVaga,
            horario: dados.horario ?? existSol.horario
        });
    }
    public async excluirSolicitacao(idSolicitacao: number, cpf:string): Promise<void> {
        if(!idSolicitacao || !cpf){throw new Error("Não é possível excluir a solicitação sem fornecer o ID dela ou sem seu identificador")}
        const existSol = await this.buscarPorId(idSolicitacao)
        if(!existSol){throw new Error("Não existe uma solicitação com este ID")}
        if(existSol.cpfUsuario != cpf){throw new Error("Sem autorização para excluir a solicitação")}
        await this.solicitacaoRepo.excluirSolicitacao(idSolicitacao)
    }

    public async solicitacaoAceita(idSolicitacao: number, idOferta: number): Promise<void> {
        if(!idSolicitacao){throw new Error("Não é possível mudar o estado da solicitação sem fornecer o ID dela")}
        const existSolicitacao = await this.solicitacaoRepo.buscarPorId(idSolicitacao) 
        if(!existSolicitacao){throw new Error("Solicitação não encontrada")}

        await this.solicitacaoRepo.atualizarStatus(idSolicitacao, "ACEITA")

        //busca a oferta
        const oferta = await this.ofertaRepo.buscarPorId(idOferta);
        if (!oferta) {
            throw new Error("Oferta de carona não encontrada.");
        }
        if (oferta.numeroVagas < existSolicitacao.qtdVaga) {
            throw new Error("Não há vagas suficientes na oferta para aceitar esta solicitação.");
        }
        // atualiza a quantidade de vagas
        const vagasRestantes = oferta.numeroVagas - existSolicitacao.qtdVaga;
        await this.solicitacaoRepo.atualizarStatus(idSolicitacao, "ACEITA");
        await this.ofertaRepo.atualizarDados(idOferta, { numeroVaga: vagasRestantes });
    }
    public async solicitacaoNegada(idSolicitacao: number): Promise<void> {
        if(!idSolicitacao){throw new Error("Não é possível mudar o estado da solicitação sem fornecer o ID dela")}
        const existSolicitacao = this.solicitacaoRepo.buscarPorId(idSolicitacao) 
        if(!existSolicitacao){throw new Error("Solicitação não encontrada")}
        this.solicitacaoRepo.atualizarStatus(idSolicitacao, "NEGADA")
    }

}
 