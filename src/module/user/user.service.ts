import { Request, Response, NextFunction } from "express";
import { conflict, notfound } from "../../utils/error";
import User from "../../DB/model/user/user.model";
import { ObjectId } from "mongoose";
export const gitprofile=async(req:Request,res:Response,next:NextFunction)=>{
const data=req.user
res.status(200).json({success:true, data: {
    user: data
  }})
}
export const blockuser=async(req:Request,res:Response,next:NextFunction)=>{
const {id}=req.params
if(!id){
    throw new conflict("bad Request")
}
const user=await User.findOne({_id:id})
if(!user){
    throw new conflict("user not found")
}
if(req.user?.blockes?.includes(user._id as unknown as ObjectId)){
    throw new conflict("user is already blocked")
}
const updateuser=await User.findByIdAndUpdate(
  req.user?.id,
  { $addToSet: { blockes: user._id },$pull:{friends:user._id} },
  { new: true }
);
if(!updateuser){
    throw new notfound("user not found")
}

res.status(200).json({message:"user blocked successfully",user:updateuser})
}
export const deletefriend=async(req:Request,res:Response,next:NextFunction)=>{
    const {id}=req.params
    if(!id){
        throw new conflict("bad Request")
    }
    const user=await User.findOne({_id:id})
    if(!user){
        throw new conflict("user not found")
    }
    if(!req.user?.friends?.includes(user._id as unknown as ObjectId)){
        throw new conflict("user not frinds")
    }
    const updateuser=await User.findByIdAndUpdate(
      req.user?.id,
      {$pull:{friends:user._id}},
      { new: true }
    );
    res.status(200).json({message:"user deleted successfully",user:updateuser})
}