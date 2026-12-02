Dia 29/10/2026:
- Modelei o DER, colocando as entidades minimas e seus atributos.

Dia 9/10/2026
- Finalizei o restante da modelagem UML. Fiz:
1. Criei os repositories UsuarioRepository, VeiculoRepositorie, OfertaRepositorie, SolicitacaoRepository.
2. Implementei as funções CRUD basicas dos repositories.
3. Implementei a relações em oferta-solicitaçao,  solicitacao-pontoDeEncontro, repositorios com entidades e services com repositorios.
4. Implementei uma composição entre solicitacao e oferta
5. Criei as funções de carona

Dia 11/11/2026:
- Fiz as paginas html que envolve crud e coloquei-as em uma pasta chamada views.
1. atualizar_corrida
2. detalhes_motorista
3. detalhes_usuario
4. historico
5. new_oferta

- adicionei estilização em cada página

Dia 12/11/2026:

- Finalizei o diagrama UML de classes, adicionando funções extras, classes extras e reoganizando as relações e dependências.

Dia 14/11/2026:

- Aprimorei o design do historico de corridas

Dia 15/11/2026:

-Construi todas as entidades da pagina entities

Dia 16/11/2026:
-fiz as tabelas em sql
-Atualizei o diagrama uml

Dia 17/11/2026:
-Aprimorando o design das views
-Criei corridaService
-Atualizei a entitie corrida

Dia 18/11/2026:
-fiz o logout do usuario
-Terminei a view detalhe-corrida e atualizaçao de corrida e newOferta
-Criei a maioria dos controllers
-Criei OfertaService


Dia 22/11/2026:
-Modifiquei o nome de new_oferta para criacao_oferta
-Coloquei a barra de menu em algumas páginas
-Criei ofertas_corrida, integrei a api
-Melhorei o design de historico

Dia 23/11/2026:
-criei o index.ts

Dia 28/11/2026:

-SolicitacaoService completo, solicitacaoController completo, solicitacaoRoutes e solicitacaoApiRoutes criados e completos. Coloquei validação nos outros services. Regras de negócio de solicitacao implementadas.


dia 30/11/2026:
- Modifiquei as entities, deixando os atributos públicos após uma dúvida com ia em relação ao retorno dos dados em uma pool.execute().

- Adicionei atributos faltantes no banco (sql)

- Adaptações nos bancos e nas entities (alguns atributos das entities iguais do banco e atributos dos banco iguais ao das entities)

- Adaptei os services para se adequar as entities

-atualizei o diagrama de classes

-criei router e controller de corrida

