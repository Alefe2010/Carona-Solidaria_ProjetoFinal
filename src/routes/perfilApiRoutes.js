import express from "express"
import verifyJWT from "../middleware/auth.js"
import { meuPerfil } from "../controllers/perfilController.js"
const perfilApiRouter = express.Router()

perfilApiRouter.get("/", verifyJWT, meuPerfil)

export default perfilApiRouter
