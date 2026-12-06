import express from "express"
import { fileURLToPath } from "url";
import path from "path"
import verifyJWT from "../middleware/auth.js"
const perfilRouter = express.Router()

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

perfilRouter.get("/", verifyJWT, (req, res) => {
    res.sendFile(path.join(__dirname, "..", "views", "perfil.html"))
})

export default perfilRouter;
