import jwt from "jsonwebtoken"

function semAcesso(req, res){
    if(req.originalUrl.startsWith("/api")){return res.status(401).json({message: "Não autenticado"})}
    return res.redirect("/auth/login")
}

function autenticarToken(req, res, next){
    const token = req.cookies?.token

    if(!token){
        console.log("Sem token")
        return semAcesso(req, res)
    }
    jwt.verify(token, process.env.jwt_secret, (err, decoded)=> {
        if (err){
            console.log("Token inválido!")
            res.clearCookie("token")
            return semAcesso(req, res)
        }
        req.user = decoded
        next()
    })
}

export default autenticarToken;