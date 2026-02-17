import express, { Request, Response } from "express"

const app = express()
const PORT = 3000

app.get("/", (req: Request, res: Response) => {
    res.send("Seja bem-vindo ao site")
})

app.listen(PORT, () => {
    console.log("Back-end iniciado com sucesso 🚀")
})