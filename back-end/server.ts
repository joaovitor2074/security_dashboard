import express, { json, Request, Response } from "express"
import { SecurityService } from "./src/services/security.service"

const app = express()
const PORT = 3000

app.use(express.json())

const securityService = new SecurityService()

//posts
app.post("/analyze", (req:Request,res:Response)=>{
    const {ip,payload} = req.body

    if(!ip || !payload){
        return res.status(400).json({error: "ip e payloaads saao obrigatorios"})
    }

    const result = securityService.analyze(ip,payload)

    return res.json(result)
})
//-----------------------------------------
//gets

app.get ("/logs", (req:Request, res:Response)=>{
    return res.json(securityService.getLogs())
})

app.get("/", (req: Request, res: Response) => {
    res.send("Seja bem-vindo ao site")
})

app.get("/blocked",(req:Request, res:Response)=>{
    res.json(securityService.getBlockedIPs())
})

app.listen(PORT, () => {
    console.log("Back-end iniciado com sucesso 🚀")
})