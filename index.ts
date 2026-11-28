import { OfertaService } from "./src/services/OfertaService.ts"
import { CorridaService } from "./src/services/CorridaService.ts"
//import { AvaliacaoService } from "./src/services/AvaliacaoService.ts"
import { SolicitacaoService } from "./src/services/SolicitacaoService.ts"
import { UsuarioService } from "./src/services/UsuarioService.ts"
import { PontoEncontroService } from "./src/services/PontoEncontroService.ts"
import VeiculoService from "./src/services/VeiculoService.ts"

//import { AvaliacaoRepository } from "./src/repositories/AvaliacaoRepository.ts"
import { OfertaCaronaRepository } from "./src/repositories/OfertaRepository.ts"
import { SolicitacaoRepository } from "./src/repositories/SolicitacaoRepository.ts"
import { UsuarioRepository } from "./src/repositories/UsuarioRepository.ts"
import { CorridaRepository } from "./src/repositories/CorridaRepository.ts"
import { PontoEncontroRepository } from "./src/repositories/PontoEncontroRepository.ts"
import { VeiculoRepository } from "./src/repositories/VeiculoRepository.ts"

//const avaliacaoRepository = new AvaliacaoRepository()
const ofertaCaronaRepository = new OfertaCaronaRepository()
const solicitacaoRepository = new SolicitacaoRepository()
const usuarioRepository = new UsuarioRepository()
const corridaRepository = new CorridaRepository()
const pontoEncontroRepository = new PontoEncontroRepository()
const veiculoRepository = new VeiculoRepository()

const usuarioService = new UsuarioService(usuarioRepository)
const ofertaService = new OfertaService(ofertaCaronaRepository)
const pontoEncontroService = new PontoEncontroService(pontoEncontroRepository)
const solicitacaoService = new SolicitacaoService(solicitacaoRepository, ofertaService, pontoEncontroService)
const corridaService = new CorridaService(corridaRepository, solicitacaoRepository)
const veiculoService = new VeiculoService(veiculoRepository)
//const avaliacaoService = new AvaliacaoService(avaliacaoRepository)

const mostrarErro = (erro: Error & { status?: number }) => console.log("erro: " + erro.message + (erro.status ? ` (status ${erro.status})` : ""))

function transformaEmDatetime(dataHora: string): string{
    return dataHora.replace("T", " ")

}

const cpfPassageiroA = "111.111.111-11"
const cpfPassageiroB = "222.222.222-22"
const cpfPassageiroC = "333.333.333-33"
const cpfPassageiroD = "444.444.444-44"
const cpfMotoristaA = "555.555.555-55"
const cpfMotoristaB = "666.666.666-66"
const cpfMotoristaC = "777.777.777-77"

// cadastro de usuarios
try {
    await usuarioService.cadastrarUsuario(cpfPassageiroA, "Passageiro A", "82 900000001", "2000-01-10", "passageiroa@email.com", "12345678")
    await usuarioService.cadastrarUsuario(cpfPassageiroB, "Passageiro B", "82 900000002", "2001-02-11", "passageirob@email.com", "12345678")
    await usuarioService.cadastrarUsuario(cpfPassageiroC, "Passageiro C", "82 900000003", "2002-03-12", "passageiroc@email.com", "12345678")
    await usuarioService.cadastrarUsuario(cpfPassageiroD, "Passageiro D", "82 900000004", "2003-04-13", "passageirod@email.com", "12345678")
    
    await usuarioService.cadastrarUsuario(cpfMotoristaA, "Motorista A", "82 911111111", "1990-05-14", "motoristaa@email.com", "12345678", "11111111111")
    await usuarioService.cadastrarUsuario(cpfMotoristaB, "Motorista B", "82 922222222", "1988-06-15", "motoristab@email.com", "12345678", "22222222222")
    await usuarioService.cadastrarUsuario(cpfMotoristaC, "Motorista C", "82 933333333", "1985-07-16", "motoristac@email.com", "12345678", "33333333333")
    
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

// Busca de usuarios por cpf
try {
    console.log(await usuarioService.buscarPorCPF(cpfPassageiroA)) 
    console.log(await usuarioService.buscarPorCPF(cpfMotoristaA)) 
    console.log(await usuarioService.buscarPorCPF("000.000.000-00")) // retornará null
    await usuarioService.buscarPorCPF("").catch(mostrarErro) // CPF vazio
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

//Busca de usuario por email
try {
    console.log(await usuarioService.buscarPorEmail("passageirob@email.com")) // retornará passageiro B
    console.log(await usuarioService.buscarPorEmail("naoexiste@email.com")) // retornará null
    await usuarioService.buscarPorEmail("").catch(mostrarErro) // email vazio
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

// atualização de dados de uma usuario
try {
    await usuarioService.atualizarDados(cpfPassageiroC, { telefone: "82999999999", nome: "", email: undefined }, cpfPassageiroC) // só o telefone é válido
    console.log(await usuarioService.buscarPorCPF(cpfPassageiroC)) // telefone atualizado
    await usuarioService.atualizarDados(cpfPassageiroC, { nome: "", telefone: null }, cpfPassageiroC).catch(mostrarErro) // sem nenhum dado válido
    await usuarioService.atualizarDados("", { nome: "X" }, "").catch(mostrarErro) // sem identificador
    await usuarioService.atualizarDados(cpfPassageiroC, { nome: "Invasor" }, cpfPassageiroA).catch(mostrarErro) // outro usuário tentando editar (403)
    await usuarioService.atualizarDados("000.000.000-00", { nome: "X" }, "000.000.000-00").catch(mostrarErro) // usuário inexistente (404)
    await usuarioService.atualizarDados(cpfPassageiroC, { CPF: "000.000.000-00", nome: "Passageiro C Atualizado" }, cpfPassageiroC) // o CPF não está na lista de campos, só o nome muda
    console.log(await usuarioService.buscarPorCPF(cpfPassageiroC)) // CPF continua o mesmo, nome atualizado
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

// Usuários: filtro por tipo
try {
    console.log(await usuarioService.filtrarPorTipo("motorista")) // retornará motoristas A, B e C
    console.log(await usuarioService.filtrarPorTipo("passageiro")) // retornará passageiros A, B, C e D
    await usuarioService.filtrarPorTipo("admin" as any).catch(mostrarErro) // tipo inválido
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

// Usuários: exclusão
try {
    await usuarioService.cadastrarUsuario("999.999.999-99", "Temporário", "82900000000", "1999-09-09", "temp@email.com", "12345678")
    await usuarioService.excluirUsuario("999.999.999-99", "999.999.999-99")
    console.log(await usuarioService.buscarPorCPF("999.999.999-99")) // retornará null
    await usuarioService.excluirUsuario("999.999.999-99", "999.999.999-99").catch(mostrarErro) // usuário já excluído (404)
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

// Veículos: cadastro (placas só para testar o veículo, diferentes das usadas nas ofertas)
try {
    await veiculoService.cadastrarVeiculo("XYZ1A23", "Preto", "Gol", 4, cpfMotoristaA) // veículo do motorista A
    await veiculoService.cadastrarVeiculo("XYZ2B34", "Branco", "Onix", 4, cpfMotoristaB) // veículo do motorista B
    console.log(await veiculoService.buscarVeiculosUsuario(cpfMotoristaA)) // retornará só o veículo do motorista A
    await veiculoService.cadastrarVeiculo("", "Preto", "Gol", 4, cpfMotoristaA).catch(mostrarErro) // sem placa
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

// Veículos: atualização
try {
    await veiculoService.atualizarDados("XYZ1A23", { cor: "Vermelho", modelo: "" }, cpfMotoristaA) // só a cor é válida
    console.log(await veiculoService.buscarPorId("XYZ1A23")) // cor atualizada
    await veiculoService.atualizarDados("XYZ1A23", { cor: "", modelo: null }, cpfMotoristaA).catch(mostrarErro) // sem nenhum dado válido
    await veiculoService.atualizarDados("XYZ1A23", { cor: "Azul" }, cpfMotoristaB).catch(mostrarErro) // veículo de outro motorista (403)
    await veiculoService.atualizarDados("ZZZ0Z00", { cor: "Azul" }, cpfMotoristaA).catch(mostrarErro) // veículo inexistente (404)
    await veiculoService.atualizarDados("", { cor: "Azul" }, cpfMotoristaA).catch(mostrarErro) // sem placa
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

// Veículos: exclusão
try {
    await veiculoService.excluirVeiculo("XYZ2B34", cpfMotoristaA).catch(mostrarErro) // veículo de outro motorista (403)
    await veiculoService.excluirVeiculo("XYZ2B34", cpfMotoristaB)
    console.log(await veiculoService.buscarPorId("XYZ2B34")) // retornará null
    await veiculoService.excluirVeiculo("XYZ2B34", cpfMotoristaB).catch(mostrarErro) // veículo já excluído (404)
    await veiculoService.excluirVeiculo("", cpfMotoristaB).catch(mostrarErro) // sem placa
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

// Veículos: placas usadas nas ofertas (ofertaCarona.placa é FK de veiculo, então precisam existir antes)
try {
    await veiculoService.cadastrarVeiculo("ABC1D23", "Prata", "Corolla", 5, cpfMotoristaA) // oferta A
    await veiculoService.cadastrarVeiculo("DEF4G56", "Azul", "HB20", 5, cpfMotoristaB) // oferta B
    await veiculoService.cadastrarVeiculo("HIJ7K89", "Cinza", "Argo", 5, cpfMotoristaC) // oferta C
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

// Ofertas: criação
 try {
    await ofertaService.criarOferta(3, "Maceió", "Marechal Deodoro", transformaEmDatetime("2026-11-24T08:00:00"), cpfMotoristaA, "ABC1D23") // Oferta A
    await ofertaService.criarOferta(3, "Marechal Deodoro", "Maceió", transformaEmDatetime("2026-11-25T09:00:00"), cpfMotoristaB, "DEF4G56") // Oferta B 
    await ofertaService.criarOferta(2, "Rio Largo", "Maceió", transformaEmDatetime("2026-11-26T10:00:00"), cpfMotoristaC, "HIJ7K89") // Oferta C
    
 } catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
 }


// Ofertas: criações inválidas
try {
    await ofertaService.criarOferta(0, "Maceió", "Marechal Deodoro", transformaEmDatetime("2026-11-26T11:00:00"), cpfMotoristaA, "ABC1D23").catch(mostrarErro) // zero vagas
    await ofertaService.criarOferta(-2, "Maceió", "Marechal Deodoro", transformaEmDatetime("2026-11-27T12:00:00"), cpfMotoristaA, "ABC1D23").catch(mostrarErro) // vagas negativas
    await ofertaService.criarOferta(2, "Maceió", "Marechal Deodoro", transformaEmDatetime("2026-11-28T13:00:00"), cpfMotoristaA, "").catch(mostrarErro) // sem placa
    await ofertaService.criarOferta(2, "", "Marechal Deodoro", transformaEmDatetime("2026-11-29T14:00:00"), cpfMotoristaA, "ABC1D23").catch(mostrarErro) // sem origem
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

const idOfertaA = 1
const idOfertaB = 2
const idOfertaC = 3

// Ofertas: consulta
try {
    console.log(await ofertaService.buscarPorId(idOfertaA)) // retornará oferta A
    console.log(await ofertaService.buscarPorId(idOfertaB)) // retornará oferta B
    console.log(await ofertaService.buscarPorId(idOfertaC)) // retornará oferta C
    console.log(await ofertaService.buscarPorId(9999)) // oferta inexistente
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

// Ofertas: atualização
try {
    await ofertaService.atualizarDados(idOfertaA, { destino: "Pontal da Barra", origem: "" }, cpfMotoristaA) // só o destino é válido
    console.log(await ofertaService.buscarPorId(idOfertaA)) // destino atualizado
    await ofertaService.atualizarDados(idOfertaA, { origem: "", destino: null }, cpfMotoristaA).catch(mostrarErro) // sem nenhum dado válido
    await ofertaService.atualizarDados(0, { destino: "X" }, cpfMotoristaA).catch(mostrarErro) // sem identificador
    await ofertaService.atualizarDados(idOfertaA, { destino: "X" }, cpfMotoristaB).catch(mostrarErro) // oferta de outro motorista (403)
    await ofertaService.atualizarDados(9999, { destino: "X" }, cpfMotoristaA).catch(mostrarErro) // oferta inexistente (404)
    await ofertaService.atualizarDados(idOfertaA, { idMotorista: cpfMotoristaB, numeroVagas: 3 }, cpfMotoristaA) // idMotorista não está na lista de campos, só as vagas entram
    console.log(await ofertaService.buscarPorId(idOfertaA)) // idMotorista continua sendo o motorista A
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

// Ofertas: filtro
try {
    console.log(await ofertaService.filtroOfertas({ origem: "Maceió" }))
    console.log(await ofertaService.filtroOfertas({ origem: "Marechal Deodoro", destino: "Maceió" }))
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}


// Ofertas: exclusão
try {
    await ofertaService.excluirOferta(idOfertaB, cpfMotoristaC).catch(mostrarErro) // oferta de outro motorista (403)
    await ofertaService.excluirOferta(idOfertaC, cpfMotoristaC)
    console.log(await ofertaService.buscarPorId(idOfertaC)) // oferta C excluída
    await ofertaService.excluirOferta(0, cpfMotoristaC).catch(mostrarErro) // sem identificador
    await ofertaService.excluirOferta(idOfertaC, cpfMotoristaC).catch(mostrarErro) // oferta já excluída (404)
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

// Solicitações: cadastro (a assinatura atual não recebe o id da oferta)
// agora a assinatura é (horario, idPontoEncontro, idOferta, cpf), e o ponto de encontro precisa existir no banco
const idPontoEncontro = 1
try {
    await solicitacaoService.cadastrarSolicitacao("08:30", idPontoEncontro, idOfertaA, cpfPassageiroA) // oferta A, passageiro A
    await solicitacaoService.cadastrarSolicitacao("08:30", idPontoEncontro, idOfertaA, cpfPassageiroB) // oferta A, passageiro B
    await solicitacaoService.cadastrarSolicitacao("08:30", idPontoEncontro, idOfertaA, cpfPassageiroC) // oferta A, passageiro C
    await solicitacaoService.cadastrarSolicitacao("08:30", idPontoEncontro, idOfertaA, cpfPassageiroD) // oferta A, passageiro D negado
    await solicitacaoService.cadastrarSolicitacao("18:00", idPontoEncontro, idOfertaB, cpfPassageiroC) // oferta B, passageiro C
    await solicitacaoService.cadastrarSolicitacao("18:00", idPontoEncontro, idOfertaB, cpfPassageiroB) // oferta B, passageiro B
    await solicitacaoService.cadastrarSolicitacao("18:00", idPontoEncontro, idOfertaB, cpfPassageiroD) // oferta B, passageiro D
    await solicitacaoService.cadastrarSolicitacao("18:00", idPontoEncontro, idOfertaB, cpfPassageiroA) // oferta B, passageiro A (esse daqui só pode ter 3 vagas) 
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

// Solicitações: cadastros inválidos (depois dos válidos, para não mudar os ids 1 a 8)
try {
    await solicitacaoService.cadastrarSolicitacao("08:30", idPontoEncontro, idOfertaA, cpfMotoristaA).catch(mostrarErro) // motorista solicitando a própria oferta (403)
    await solicitacaoService.cadastrarSolicitacao("07:30", idPontoEncontro, idOfertaA, cpfPassageiroA).catch(mostrarErro) // horário anterior ao da oferta (400)
    await solicitacaoService.cadastrarSolicitacao("08:30", idPontoEncontro, 9999, cpfPassageiroA).catch(mostrarErro) // oferta inexistente (404)
    await solicitacaoService.cadastrarSolicitacao("08:30", 9999, idOfertaA, cpfPassageiroA).catch(mostrarErro) // ponto de encontro inexistente (404)
    await solicitacaoService.cadastrarSolicitacao("", idPontoEncontro, idOfertaA, cpfPassageiroA).catch(mostrarErro) // sem horário (400)
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

// Solicitações: consulta e atualização
try {
    console.log(await solicitacaoService.buscarPorId(1)) // retornará solicitação do passageiro A
    await solicitacaoService.buscarPorId(9999).catch(mostrarErro) // solicitação inexistente (agora lança erro 404)
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

// atualização de dados da solicitacao
try {
    await solicitacaoService.atualizarDados(1, { horario: "08:00" }, cpfPassageiroA)
    console.log(await solicitacaoService.buscarPorId(1)) 
    await solicitacaoService.atualizarDados(1, { horario: "09:00" }, cpfPassageiroB).catch(mostrarErro) // outro passageiro tentando editar (403)
    await solicitacaoService.atualizarDados(1, {}, cpfPassageiroA).catch(mostrarErro) // sem nenhum dado (400)
    await solicitacaoService.atualizarDados(9999, { horario: "09:00" }, cpfPassageiroA).catch(mostrarErro) // solicitação inexistente (404)
    await solicitacaoService.atualizarDados(0, { horario: "09:00" }, cpfPassageiroA).catch(mostrarErro) // sem identificador (400)
    
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

// Solicitações: respostas dos motoristas
try {
    await solicitacaoService.solicitacaoAceita(1, cpfPassageiroA).catch(mostrarErro) // o próprio passageiro tentando aceitar (403)
    await solicitacaoService.solicitacaoNegada(1, cpfPassageiroA).catch(mostrarErro) // o próprio passageiro tentando negar (403)
    await solicitacaoService.solicitacaoAceita(9999, cpfMotoristaA).catch(mostrarErro) // solicitação inexistente (404)

    await solicitacaoService.solicitacaoAceita(1, cpfMotoristaA) // oferta A, passageiro A
    await solicitacaoService.solicitacaoAceita(2, cpfMotoristaA) // oferta A, passageiro B
    await solicitacaoService.solicitacaoAceita(3, cpfMotoristaA) // oferta A, passageiro C
    await solicitacaoService.solicitacaoNegada(4, cpfMotoristaA) // oferta A, passageiro D
    
    await solicitacaoService.solicitacaoAceita(5, cpfMotoristaB) // oferta B, passageiro C
    await solicitacaoService.solicitacaoAceita(6, cpfMotoristaB) // oferta B, passageiro B
    await solicitacaoService.solicitacaoAceita(7, cpfMotoristaB) // oferta B, passageiro D
    await solicitacaoService.solicitacaoAceita(8, cpfMotoristaB).catch(mostrarErro) // oferta B, passageiro A deve falhar pq as vagas da oferta ja foi lotada. (409)
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

// Solicitações: listagens
try {
    console.log(await solicitacaoService.buscarSolicitacoesUsuario(cpfPassageiroA)) // solicitações 1 e 8 do passageiro A
    console.log(await solicitacaoService.buscarSolicitacoesOferta(idOfertaA)) // solicitações 1 a 4 da oferta A
    console.log(await solicitacaoService.filtrarSolAceitasOferta(idOfertaA)) // aceitas da oferta A: 1, 2 e 3
    console.log(await solicitacaoService.filtrarSolAceitasOferta(idOfertaB)) // aceitas da oferta B: 5, 6 e 7
    await solicitacaoService.buscarSolicitacoesUsuario("").catch(mostrarErro) // sem cpf (400)
    await solicitacaoService.buscarSolicitacoesOferta(9999).catch(mostrarErro) // oferta inexistente (404)
    await solicitacaoService.filtrarSolAceitasOferta(0).catch(mostrarErro) // sem identificador (400)
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

// excluindo solicitações
try {
    await solicitacaoService.excluirSolicitacao(7, cpfPassageiroA).catch(mostrarErro) // solicitação de outro passageiro (403)
    await solicitacaoService.excluirSolicitacao(8, cpfPassageiroA)
    await solicitacaoService.buscarPorId(8).catch(mostrarErro) // solicitação 8 excluída (agora lança erro 404)
    await solicitacaoService.excluirSolicitacao(0, cpfPassageiroA).catch(mostrarErro) // sem identificador (400)
    await solicitacaoService.excluirSolicitacao(8, cpfPassageiroA).catch(mostrarErro) // solicitação já excluída (404)
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

// Corridas

const idCorridaA = 1

try {
    await corridaService.criarCorrida(1) // corrida da oferta A
    console.log(await corridaService.buscarPorId(idCorridaA)) // retornará corrida A
    await corridaService.buscarPorId(0).catch(mostrarErro) // sem identificador
    
    console.log(await corridaService.ListarParticipantesCorrida(idCorridaA)) // retornará passageiros A, B e C
    
    await corridaService.finalizarCorrida(idCorridaA)
    console.log(await corridaService.buscarPorId(idCorridaA)) // corrida finalizada
    await corridaService.finalizarCorrida(0).catch(mostrarErro) // sem identificador (400)
    await corridaService.finalizarCorrida(9999).catch(mostrarErro) // corrida inexistente (404)
} catch (error) {
    throw new Error(`Ocorreu um erro: ${error}`)
}

// Avaliações (comentado: a tabela avaliacao ainda não tem idCorrida nem idUsuario, e o service recebe idUsuario como number, mas o usuário é identificado pelo CPF)
// try {
//     await avaliacaoService.fazerAvaliacao(idCorridaA, 5, "Ótima corrida!", "PASSAGEIRO", 1) // passageiro avaliando o motorista
//     await avaliacaoService.fazerAvaliacao(idCorridaA, 4, "Passageiro pontual", "MOTORISTA", 2) // motorista avaliando o passageiro
//     console.log(await avaliacaoService.filtrarAvaliacoes(1)) // avaliações do usuário 1
//     console.log(await avaliacaoService.mediaAvaliacoes(1)) // média das notas do usuário 1
// } catch (error) {
//     throw new Error(`Ocorreu um erro: ${error}`)
// }