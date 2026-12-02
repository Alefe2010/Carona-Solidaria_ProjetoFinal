import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import { UsuarioService } from "../services/UsuarioService.ts"
import { UsuarioRepository } from "../repositories/UsuarioRepository.ts"


dotenv.config()

async function login(req, res){
    try {
        const {email, senha, fone} = req.body

        if (!email || !senha) {
            return res.status(400).json({ erro: "E-mail e senha são obrigatórios!" });
        }
        const usuarioRepo = new UsuarioRepository()
        const usuarioService = new UsuarioService(usuarioRepo)
        const usuario = await usuarioService.buscarPorEmail(email);

        if (!usuario) {
            return res.status(401).json({ erro: "E-mail ou senha inválidos!" });
        }
        const senhaValida = senha === usuario.senha  

        if (!senhaValida) {
            return res.status(401).json({ erro: "E-mail ou senha inválidos!" });
        }

        const token = jwt.sign(
            { CPF: usuario.CPF, cpf: usuario.CPF, email: usuario.email, nome: usuario.nome },
            process.env.jwt_secret,
            { expiresIn: "1d" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 24 * 60 * 60 * 1000 
        });
        console.log("Logado!");
            const redirectUrl = !usuario.cnh ? "/passenger" : "/driver";
            return res.status(200).json({ message: "Sucesso!", redirectUrl });
    } catch(error){
        console.error("Erro no login:", error);
        return res.status(500).json({ erro: "Erro interno ao tentar fazer login." });
    }
}
function logout(req, res) {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
  console.log("Logout realizado com sucesso")
  return res.redirect("/")
  
}

async function signUp(req, res) {
    console.log(">>> CHEGOU NO NOVO SIGNUP! Body recebido:", req.body);
    try {
        const {cpf, nome, telefone, data_nasc, email, senha, cnh} = req.body;
        const usuarioRepo = new UsuarioRepository();
        const usuarioService = new UsuarioService(usuarioRepo);
        const usuario = await usuarioService.cadastrarUsuario(
            cpf,
            nome,
            telefone, 
            data_nasc, 
            email, 
            senha, 
            cnh || null
        );
        const payload = { CPF: cpf, cpf: cpf, email: email, nome: nome};
        const token = jwt.sign(payload, process.env.jwt_secret, { expiresIn: "1d" });
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
        });
        const redirectUrl = !(usuario?.cnh || cnh) ? "/passenger" : "/driver";
        return res.status(201).json({
            message: "Cadastro realizado com sucesso!",
            redirectUrl
        });
    } catch (error) {
        console.error("DETALHE DO ERRO 500:", error);
        return res.status(500).json({ message: error.message });
    }
       
}

export default {login, logout, signUp};
