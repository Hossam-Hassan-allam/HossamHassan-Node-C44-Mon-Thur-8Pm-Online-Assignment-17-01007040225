import { NextFunction,Request,Response } from "express";
import { wrongdata } from "../utils/error";
import { z } from "zod";

export const isvalid =(checkdata:z.ZodType<any>)=>{
return (req:Request,res:Response,next:NextFunction)=>{
let data={...req.body,...req.params,...req.query}
const result=checkdata.safeParse(data)
let errormassege
   if(!result.success){
    errormassege=result.error.issues.map((issue)=>{
      let path=issue.path
      let message=issue.message
    return {path,message}
    })
   errormassege=JSON.stringify(errormassege)
    throw new wrongdata(errormassege)
   }
   next();
}
}