import { NextFunction,Request,Response } from "express"
import { Chat } from "../../DB/model/chat/model.chat"
import { conflict } from "../../utils/error"
class Chatclass {
   gitchat=async(req:Request,res:Response,next:NextFunction)=>{
   try {
   const iduser=req.user?.id
   const {id}=req.params
   const chat = await Chat.findOne({ users: { $all: [id, iduser] } })
  .populate({
    path: "messages"});


   res.status(201).json({massage:"return success",success:true,data:{
    chat
   }})
   } catch (error) {
      console.error(error)
      next(error)
   }
   }
}
export default new Chatclass()