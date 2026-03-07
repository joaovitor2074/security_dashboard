import { json, Request, Response } from "express"
import * as express from "express"
import { SecurityService } from "./services/security.service"
import * as RateLimit from "express-rate-limit"

import * as cors from "cors"

const app = express()
const PORT = 3000

const limiter = RateLimit({
    windowMs:15 * 60 * 1000,
    max:10,
    message: {
        error: "Muitas requisicoes detectadas. tente novamente mais tarde"
    }
})

const analyzeLimiter = RateLimit({
     windowMs:5 * 60 * 1000,
    max:10,
    message: {
        error: "Muitas requisicoes detectadas. tente novamente mais tarde"
    },
    standardHeaders:true,
    legacyHeaders:false,
})

app.use(express.json())
app.use(cors({
    origin: "http://localhost:5173"
}))


app.use(limiter)

const securityService = new SecurityService()

//posts
app.post("/analyze", (req:Request, res:Response) => {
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
app.get("/stats", (req:Request,res:Response)=>{
    res.json(securityService.getstats())
}) 

app.get("/blocked",(req:Request, res:Response)=>{
    res.json(securityService.getBlockedIPs())
})



app.listen(PORT, () => {
    console.log("Back-end iniciado com sucesso 🚀")
})