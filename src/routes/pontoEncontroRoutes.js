import express from "express"
const pontoRouter = express.Router()
import { fileURLToPath } from "url";
import path from "path"

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
    
pontoRouter.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "views", "ponto_encontro.html"))
})

export default pontoRouter;