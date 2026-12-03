import express from "express"
const pontoRouter = express.Router()
import { fileURLToPath } from "url";
import path from "path"

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
    
pontoRouter.get("/m", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "views", "ponto_encontro_moto.html"))
})
pontoRouter.get("/p", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "views", "ponto_encontro_passag.html"))
})

export default pontoRouter;