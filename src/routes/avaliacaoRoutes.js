import express from "express"
const avaliacaoRouter = express.Router()
import { fileURLToPath } from "url";
import path from "path"

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

avaliacaoRouter.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "views", "avaliacoes.html"))
})

export default avaliacaoRouter;
