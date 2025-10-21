import { Request, Response,NextFunction } from "express";
import { type Express } from "express";
import connectDB from "./DB/connectDB";
import authControler from "./module/auth/auth.controler";
import postcontroler from "./module/Post/Post.controler"
import commentcontroler from "./module/comment/comment.controler"
import chatcontroller from './module/chat/chat.controler'
import { Apperror } from "./utils/error";
import userconroller from './module/user/user.conttroler'
import cors from 'cors'
function applcation(app:Express,express:any){
connectDB()
//barse data from row body
app.use(express.json())
app.use(cors({origin:"*"}))
app.use("/auth",authControler)
app.use('/post',postcontroler)
app.use('/comment',commentcontroler)
app.use('/user',userconroller)
app.use('/chat',chatcontroller)
app.use("/{*dummy}",(req,res,next)=>{
    res.status(404).json({mesage:"page not found",success:false})
})
app.use((err:Apperror,req:Request,res:Response,next:NextFunction)=>{
return res.status(500).json({message:err.message,where:err.stack})
})
}
export default applcation
