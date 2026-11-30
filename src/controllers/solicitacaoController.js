import { SolicitacaoService } from "../services/SolicitacaoService.ts"
import { SolicitacaoRepository }  from "../repositories/SolicitacaoRepository.ts";
import { UsuarioRepository } from "../repositories/UsuarioRepository.ts";
import { OfertaCaronaRepository } from "../repositories/OfertaRepository.ts";

const solicitacaoRepo = new SolicitacaoRepository();
const usuarioRepo = new UsuarioRepository();
const ofertaRepo = new OfertaCaronaRepository();
const solicitacaoService = new SolicitacaoService(solicitacaoRepo, usuarioRepo, ofertaRepo);

export async function cadastrarSolicitacao(req, res){
    const {idUsuario, idOferta, situacao, horario} = req.body
    await SolicitacaoService.criarSolicitacao(idUsuario, idOferta, situacao, horario)
    return res.status(200).json({message: "Solicitação cadastrada no sistema!"})
}
export async function buscarPorId(req, res) {
    const solicitacao = await SolicitacaoService.buscarPorId(req.params.id)
    return res.status(200).json({solicitacao: solicitacao})    
}
// Apresenta todas as solicitações recebidas em uma oferta
export async function buscarRecebidasPorOferta(req, res) {
    try {
        const idOferta = Number(req.params.idOferta);
        const cpfMotorista = req.query.cpf;

        const solicitacoes = await this.solicitacaoService.buscarSolicitacoesRecebidas(
            idOferta,
            cpfMotorista
        );

        return res.status(200).json(solicitacoes);
    } catch (error) {
        return res.status(400).json({ erro: error.message });
    }
}
export async function buscarMinhasSolicitacoes(req, res) {
    try {
        const { cpf } = req.query;

        const solicitacoes = await solicitacaoService.buscarSolicitacoesPorUsuario(cpf);

        return res.status(200).json(solicitacoes);
    } catch (error) {
        return res.status(400).json({ erro: error.message });
    }
}

export async function filtrarSolAceitas(req, res) {
    try {
        const idOferta = Number(req.params.idOferta);

        const aceitas = await solicitacaoService.filtrarSolicitacoesAceitas(idOferta);

        return res.status(200).json({solicitacoes: aceitas});
    } catch (error) {
        return res.status(400).json({ erro: error.message });
    }
}

export async function atualizarDados(req, res) {

    const {idUsuario, idOferta, situacao, horario} = req.body
    const idSolicitacao = req.params.id
    const dadosOferta = {idUsuario: idUsuario, idOferta: idOferta, situacao: situacao, horario: horario}
    
    await SolicitacaoService.atualizarDados(idSolicitacao, dadosOferta)
    
    return res.status(200).json({message: "Atualizado!"})
}

export async function excluirSolicitacao(req, res){
    await SolicitacaoService.excluirSolicitacao(req.params.id)
    return res.status(200).json({message: "Deletado com sucesso!"})
}

export async function situacaoAceita(req, res) {
    await SolicitacaoService.situacaoAceita(req.params.id)
    res.status(200).json({message: "Solicitação aceita!"})
}
export async function situacaoNegada(){
    await SolicitacaoService.situacaoNegada(req.params.id)
    res.status(200).json({message: "Solicitação negada!"})
}

