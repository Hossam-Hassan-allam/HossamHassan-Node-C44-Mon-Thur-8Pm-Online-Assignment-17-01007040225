import express from 'express'
import applcation from './app.conroler'
import { config } from 'dotenv'
import { initsocket } from './utils/socket.io'
config({path:"./config/local.env"})
const app=express()
const port=process.env.PORT
const server=app.listen(port,()=>{ 
    console.log("app is running in ",port)
})
initsocket(server)
applcation(app,express)