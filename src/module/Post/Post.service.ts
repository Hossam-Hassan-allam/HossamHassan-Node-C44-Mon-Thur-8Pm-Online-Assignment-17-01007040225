import { NextFunction,Request,Response } from "express";
import { PostDto, PostDtoUpdate } from "./dto.post";
import { PostDataFactory } from "./factory";
import { IUser } from "../../utils/common/interface";
import { postrepostry } from "../../DB/model/Post/repostry.post";
import { conflict, forbaddiendata } from "../../utils/error";
import {ReposatoryComment}  from "../../DB/model/comment/repos.comment";
import userRepostory from "../../DB/model/user/repostory.user";
import { sentEmail } from "../../utils/email";
import { ObjectId } from "mongoose";
 class Postclass {
    private postdatafactory=new PostDataFactory()
    private postDb=new postrepostry()
    private commentDb=new ReposatoryComment()
    private userdb=new userRepostory()
    creat=async(req:Request,res:Response,next:NextFunction)=>{
    //get data
    const Data:PostDto=req.body
    //pass data to factory  
    const post=this.postdatafactory.Factordata(Data,req.user as IUser)
    //get data after factor pass it to DB
    const savepost=await this.postDb.create(post)
    //sent Response
    if(!savepost){
        throw new conflict("error can not save post")
    }
    if(savepost.tags){
    for (const element of savepost.tags){
        const user=await this.userdb.findUserById(element.toString()) as IUser
       await sentEmail({to:user.email,subject:"mention in post",text:`${req.user?.fname} ${req.user?.lname} mentioned you in post the id post:${savepost.id}`})
    }}
    res.status(201).json({message:"save post success",post:savepost})
    }
    reaction=async(req:Request,res:Response)=>{
    //get id for post from params
    const {id}=req.params
    //get react from body
    const {react}=req.body
    const iduser=req.user?.id
    const post=await this.postDb.findpostById(id as string)
    if(!post){
        throw new conflict("post not found")
    }
    if(post.freez){
        throw new conflict("can not do reaction in this post")
    }
  //found auther for post
  const auther=await this.userdb.findUserById(post.authorId.toString()) as IUser
  if(auther.blockes?.includes(iduser as ObjectId)){
    throw new conflict("you are blocked")
  }
 const existingIndex = post?.react?.findIndex((r: any) => r.user.toString() == iduser);
 if(existingIndex!=-1){
    await this.postDb.updateOne(
      { _id: id, "react.user":iduser}, 
      { $set: { "react.$.reactions": react} }
    );
 }//if have react and want remove it 
 else if(["","null","undefined"].includes(react)){
    await this.postDb.updateOne({_id:iduser},{
     $pull: {react:post.react?[existingIndex]:null} // لما بدخل الداتا بيز ال اوبجيكت مش بيتشال بتاع الرياكشن 
    })
 }
 else{
    //new reaction
    await this.postDb.update({_id:id},{
        $push:{
            react:{
            reactions:react,
            user:iduser
            }
        }
    })}

    return res.sendStatus(204)
    }
    getpost=async(req:Request,res:Response)=>{
        const {id}=req.params
        if(!id){
            throw new conflict("bad Request")
        }
        //get post 
        const post=await this.postDb.getOnewithId({_id:id},{},{
        populate:[
            {path:"authorId",select:"fullName fname lname"},
            {path:"react.user",select:"fullName fname lname"},
            {path:"comments",select:"comment",match:{IdParentComment:null}}
        ]
        })
        //sent res
        res.status(200).json({messsage:"get bost",post:post})
    }
    deletepost=async(req:Request,res:Response)=>{
    //get data
    const {id}=req.params
    const post=await this.postDb.findpostById(id as string)
    if(!post){
        throw new conflict("post not found")
    }
    if(post.authorId!==req.user?.id){
        throw new conflict("you are not authorized")
    }
    await this.commentDb.deleteall({idpost:id as string})
    await this.postDb.deletepost(id as string)
    res.status(200).json({message:"post deleted successfully",post:post})
    }
    freezpost=async(req:Request,res:Response)=>{
        const {id}=req.params
        const post=await this.postDb.findpostById(id as string)
        if(!post){
            throw new conflict("post not found")
        }
        if(post.authorId!==req.user?.id){
            throw new conflict("you are not authorized")
        }
        await this.postDb.updateOne({_id:id},{freez:true})
        res.status(200).json({message:"post freezed successfully",post:post})
    }
    updatepost=async(req:Request,res:Response)=>{
        const {id}=req.params
        const updatedata:PostDtoUpdate=req.body        
        if(!updatedata){
            throw new forbaddiendata("no data to update")
        }
        const post=await this.postDb.findpostById(id as string)
        if(!post){
            throw new conflict("post not found")
        }
        console.log(post.authorId,req.user?.id);
        
        if(post.authorId!=req.user?.id){
            throw new conflict("you are not authorized")
        }
        const postdata=this.postdatafactory.FactorUpdateData(updatedata)
        await this.postDb.updateOne({_id:id},postdata)
        res.status(200).json({message:"post updatted successfully",post:post})
    }
}
export default new Postclass()