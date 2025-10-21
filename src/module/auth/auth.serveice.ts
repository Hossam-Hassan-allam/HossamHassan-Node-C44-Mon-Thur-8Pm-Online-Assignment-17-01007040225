import { Request, Response, NextFunction } from "express";
import {IsVerfy, LogInDTO, RegisterDto,updateEmail,updatePassword,updateProfile} from "./dto.auth";
import {conflict, forbaddiendata, notfound, wrongdata} from "../../utils/error/index"
import userRepostory from "../../DB/model/user/repostory.user";
import {Factory} from "./factory";
import { comparePassword } from "../../utils/hash";
import { GenerateToken } from "../../utils/token";
import { IUser } from "../../utils/common/interface";
class AuthService{
  private userRepostory=new userRepostory()
  private factory=new Factory()
   constructor(){
   }
register =async(req:Request,res:Response,next:NextFunction)=>{
    const registerDto:RegisterDto=req.body
   //check excit or not
    const userexcit=await this.userRepostory.findUserByEmail(registerDto.email)
    if(userexcit){
      throw new conflict("user alryde excit")
    }
   //factor data
   const user=this.factory.redisterfactory(registerDto)
   //add to data base
    await this.userRepostory.create(user)
    res.status(200).json({message:"sent otp to your email",success:true})
   }
   //verfy account
isverfiy=async(req:Request,res:Response,next:NextFunction)=>{
   const data:IsVerfy=req.body
   //check userexcit
   const userexcit=await this.userRepostory.findUserByEmail(data.email)
   if(!userexcit){
   throw new notfound("user not found")
   }
   //check otp t or f 
   if(userexcit.otp!=data.otp){
    throw new wrongdata("not correct otp")
   }
   //check expire otp 
   const dateexpired=userexcit.expireOtp as unknown as Date
   if(Date.now()> dateexpired.getTime()){
   throw new conflict("otp is expire")
   }
   //sent res 204 not have data
   await this.userRepostory.update({email:userexcit.email},{isVerified:true,otp:"",expireOtp:Date.now()})
   res.sendStatus(204)
   }
LogIn=async(req:Request,res:Response,next:NextFunction)=>{
   //get data from fe
   const data:LogInDTO=req.body
   //check user excit
   const userexcit=await this.userRepostory.findUserByEmail(data.email)
   if(!userexcit){
    throw new notfound("user not found")
   }
  //check hash pass
  const checkpass= await comparePassword(data.password,userexcit.password)
  if(!checkpass){
    throw new forbaddiendata("wrong data")
  }
   // generat token
   const token=GenerateToken({payload:{_id:userexcit.id,role:userexcit.role},options:{expiresIn:'1d'}})
   //refreach token
   const refreachtoken=GenerateToken({payload:{_id:userexcit.id,role:userexcit.role},options:{expiresIn:'2m'}})
   //sent Response
res.status(200).json({
  message: "log in success",
  success: true,
  data: {
    accessToken: token,
    refrtoken: refreachtoken
  }
});

}
updatepassword=async(req:Request,res:Response,next:NextFunction)=>{
   const data:updatePassword=req.body
   const user=req.user as IUser
  //check hash pass
  const checkpass= await comparePassword(data.oldpassword,user.password)
  if(!checkpass){
    throw new forbaddiendata("wrong password")
  }
  //check confirm pass
  if(data.password!=data.confirmpassword){
    throw new forbaddiendata("password not match")
  }
  const updatepassword=this.factory.updatedatafactory(data)
  const updateduser= await this.userRepostory.update({email:user.email},updatepassword)
 res.status(200).json({message:"update password success",success:true})
}
updateprofile=async(req:Request,res:Response,next:NextFunction)=>{
   //get new data from fe
   const data:updateProfile=req.body
   if(!data.fullName && !data.phoneNumber){
    throw new wrongdata("enter data to update")
   }
   const user=req.user as IUser
   const updateprofile=this.factory.updateprofilefactory(data)
   const updateduser= await this.userRepostory.update({email:user.email},updateprofile)
   res.status(200).json({message:"update profile success",success:true,updateduser:updateduser})
}
updateemail=async(req:Request,res:Response,next:NextFunction)=>{
   const data:updateEmail=req.body
   const user=req.user as IUser
   if(req.user?.password!=data.password){
    throw new wrongdata("not coorect password")
   }
   const updateemail=this.factory.updateemailfactory(data)
   const updateduser= await this.userRepostory.update({email:user.email},updateemail)
   res.status(200).json({message:"update email success",success:true})
}

}
export default new AuthService()