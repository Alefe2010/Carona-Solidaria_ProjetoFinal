import express from "express"
const router = express.Router()
import authController from "../controllers/authController.js"
import { fileURLToPath } from "url";
import path from "path"
import verifyJWT from "../middleware/auth.js"
import { UsuarioRepository } from "../repositories/UsuarioRepository.ts"
import { meuPerfil } from "../controllers/perfilController.js"

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


router.get("/",  (req, res) => {
    res.sendFile(path.join(__dirname,"..", "views", "tela_inicio.html"))
})

//----- Login -----
router.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "views", "login.html"))
})
router.post("/login", (req, res) => authController.login(req, res) )

//----- Cadastro -----
router.get("/signin", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "views", "cadastro.html"))
})
router.post("/signin", (req, res) => authController.signUp(req, res))

// ----- Sair -----
router.get("/logout", (req, res) => authController.logout(req, res));

//  ----- Pegar o nome -----
//  tipo: motorista (tem CNH) ou passageiro -> usado para montar o menu lateral
router.get("/me", verifyJWT, async (req, res) => {
    try {
        const usuario = await new UsuarioRepository().buscarPorCPF(req.user.CPF)
        const tipo = usuario?.cnh ? "motorista" : "passageiro"
        return res.status(200).json({ nome: usuario?.nome ?? req.user.nome, tipo });
    } catch (err) {
        return res.status(200).json({ nome: req.user.nome, tipo: "passageiro" });
    }
});
// ----- Dados do perfil (usuário, veículos, média) -----
router.get("/profile", verifyJWT, meuPerfil)

export default router;
