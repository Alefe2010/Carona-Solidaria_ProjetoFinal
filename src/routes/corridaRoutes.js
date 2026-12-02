import express from "express"
const corridaRouter = express.Router()
import { fileURLToPath } from "url";
import path from "path"

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
    
corridaRouter.get("/minhas", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "views", "historico_corrida.html"))
})

corridaRouter.get("/:id", (req, res)=>{
    res.sendFile(path.join(__dirname, "..", "views", "detalhes_corrida.html"))
})

export default corridaRouter