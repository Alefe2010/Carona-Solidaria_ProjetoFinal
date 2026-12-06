import express from "express"
import cookieParser from "cookie-parser"
import dotenv from "dotenv"
import path from "path"
import { fileURLToPath } from "url"
import verifyJWT from "./src/middleware/auth.js"
import authRoutes from "./src/routes/authRoutes.js"
import ofertasRoutes from "./src/routes/ofertasRoutes.js"
import ofertasApiRoutes from "./src/routes/ofertasApiRoutes.js"
import veiculoRoutes from "./src/routes/veiculoRoutes.js"
import veiculoApiRoutes from "./src/routes/veiculoApiRoutes.js"
import solicitacaoRoutes from "./src/routes/solicitacaoRoutes.js"
import solicitacaoApiRoutes from "./src/routes/solicitacaoApiRoutes.js"
import corridaRoutes from "./src/routes/corridaRoutes.js"
import corridaApiRoutes from "./src/routes/corridaApiRoutes.js"
import pontoRoutes from "./src/routes/pontoEncontroRoutes.js"
import pontoApiRoutes from "./src/routes/pontoEncontroApiRoutes.js"
import avaliacaoRoutes from "./src/routes/avaliacaoRoutes.js"
import avaliacaoApiRoutes from "./src/routes/avaliacaoApiRoutes.js"
import usuarioApiRoutes from "./src/routes/usuarioApiRoutes.js"
import perfilRoutes from "./src/routes/perfilRoutes.js"
import perfilApiRoutes from "./src/routes/perfilApiRoutes.js"

dotenv.config()
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use("/styles", express.static(path.join(__dirname, "public", "styles")))
app.use(express.static(path.join(__dirname, "public")))

const view = (f) => (req, res) => res.sendFile(path.join(__dirname, "src","views", f))
app.get("/", view("tela_inicio.html"))
app.use("/auth", authRoutes)

app.get("/driver", verifyJWT, view("tela_motorista.html"))
app.get("/passenger", verifyJWT, view("tela_passageiro.html"))
app.use("/offer", verifyJWT, ofertasRoutes)
app.use("/vehicles", verifyJWT, veiculoRoutes)
app.use("/requests", verifyJWT, solicitacaoRoutes)
app.use("/rides", verifyJWT, corridaRoutes)
app.use("/point", verifyJWT, pontoRoutes)
app.use("/evaluation", verifyJWT, avaliacaoRoutes)
app.use("/profile", verifyJWT, perfilRoutes)


app.use("/api/offer", verifyJWT, ofertasApiRoutes)
app.use("/api/vehicles", verifyJWT, veiculoApiRoutes)
app.use("/api/requests", verifyJWT, solicitacaoApiRoutes)
app.use("/api/rides", verifyJWT, corridaApiRoutes)
app.use("/api/point", verifyJWT, pontoApiRoutes)
app.use("/api/evaluation", verifyJWT, avaliacaoApiRoutes)
app.use("/api/users", verifyJWT, usuarioApiRoutes)
app.use("/api/profile", verifyJWT, perfilApiRoutes)

app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ erro: "Erro interno" })
})
const port = process.env.PORT || 3000
app.listen(port, () => console.log(`http://localhost:${port}`))
