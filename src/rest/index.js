import express from "express"

const app = express()
app.listen(DEFAULT_PORT,err=>{
    if(err)
        throw new Error("Connection Erro")
})