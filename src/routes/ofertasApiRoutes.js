import express from "express"
const ofertaApiRouter = express.Router()
import {buscarOfertas, buscarPorId, atualizarDados, criarOferta, excluirOferta, buscarOfertasDeUsuario, filtrarOfertas} from "../controllers/ofertaController.js"

ofertaApiRouter.get("/", buscarOfertas)

ofertaApiRouter.get("/filter", filtrarOfertas)

ofertaApiRouter.get("/my-offers", buscarOfertasDeUsuario)

ofertaApiRouter.post("/create", criarOferta)

ofertaApiRouter.post("/criar", criarOferta)

ofertaApiRouter.get("/minhas-ofertas", buscarOfertasDeUsuario)

ofertaApiRouter.get("/:id", buscarPorId)

ofertaApiRouter.put("/:id", atualizarDados)

ofertaApiRouter.patch("/:id", atualizarDados)

ofertaApiRouter.delete("/:id", excluirOferta)

export default ofertaApiRouter