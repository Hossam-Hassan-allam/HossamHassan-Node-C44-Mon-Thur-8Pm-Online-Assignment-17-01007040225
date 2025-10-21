import {Request,Response} from "express";
import { conflict, forbaddiendata, notfound } from "../../utils/error";
import { postrepostry } from "../../DB/model/Post/repostry.post";
import { ReposatoryComment } from "../../DB/model/comment/repos.comment";
import { CommentFactorData } from "./factory";
import { Icomment, IUser,IPost} from "../../utils/common/interface";
import { ObjectId } from "mongoose";
import User from "../../DB/model/user/user.model";
       
 class CommentClass{
    private readonly postDb=new postrepostry()
    private readonly commentDB=new ReposatoryComment()
    private readonly factordata=new CommentFactorData()
    public createcomment=async(req:Request,res:Response)=>{
        //get data
        const {postId,id}=req.params        
        const comment=req.body
         if(!comment){
            throw new forbaddiendata("write comment first")
        }
       const post=await this.postDb.findpostById(postId as string)
       if(!post){
        throw new notfound("post not found")
       }
       if(post.freez){
         throw new conflict("can not add comment in this post")
       }
       const auther=await User.findById(post.authorId) as IUser
       if(auther.blockes?.includes(req.user?.id as ObjectId)){
         throw new conflict("you are blocked")
       }
    let commentf: Icomment|any
    if (!id) {
  // root comment
  commentf = this.factordata.factorData(comment, req.user as IUser, post)
   } else {
  // reply to another comment
  const commentP = await this.commentDB.findCommentWithId(id)
  if (!commentP) throw new Error("Parent comment not found")
  commentf = this.factordata.factorData(comment, req.user as IUser, post,commentP)
   }
     const comm = await this.commentDB.create(commentf)
     this.postDb.update({_id:postId},{
      $push:{comments:comm.id}
     })
      res.status(200).json({massage:"succfull create comment",comment:comm})
    }
    commentreplay=async(req:Request,res:Response)=>{
      //get data 
      const{id}=req.params
      if(!id){
         throw new forbaddiendata("where is the id for comment?")
      }
      const comment=await this.commentDB.findone({_id:id},{},{populate:[
         {path:"replay",select:"comment"}
      ]})
      if(!comment){
         throw new notfound("comment not found")
      }
      const auther=await User.findById(comment.UserId) as IUser
      if(auther.blockes?.includes(req.user?.id as ObjectId)){
        throw new conflict("you are blocked")
      }
      res.status(200).json({message:"succfull",comment:comment})
    }
    deletecomment=async(req:Request,res:Response)=>{
      const {id}=req.params
      if(!id){
         throw new forbaddiendata("where is the id for comment?")
      }
      const comment=await this.commentDB.findone({_id:id},{},{
         populate:[
            {path:"idpost",select:"authorId"}
         ]
      })
      if(
         comment?.UserId!=req.user?.id && ((comment?.idpost as unknown as IPost)?.authorId as any)?.toString() !== req.user?.id?.toString()
      ){
         throw new conflict("you are not authorized")
      }
      if(!comment){
         throw new notfound("comment not found")
      }
      await this.commentDB.deletewithid(id)
     await this.postDb.update({_id:comment.idpost},{
         $pull:{comments:id}
      })
      res.status(200).json({message:"succfull delete comment & replay",comment:comment})
    }
    reaction=async(req:Request,res:Response)=>{
        //get id for comment from params
        const {id}=req.params
        //get react from body
        const {react}=req.body
        const iduser=req.user?.id
        const comment=await this.commentDB.findCommentWithId(id as string)
        if(!comment){
            throw new conflict("comment not found")
        }
        if(comment.freez){
         throw new conflict("can not make reaction in this comment")
        }
     const auther=await User.findById(comment.UserId) as IUser
      if(auther.blockes?.includes(iduser as ObjectId)){
        throw new conflict("you are blocked")
      }
     const existingIndex = comment?.react?.findIndex((r: any) => r.user.toString() == iduser);
     if(existingIndex!=-1){
        await this.commentDB.updateOne(
          {_id: id, "react.user":iduser}, 
          {$set: { "react.$.reactions": react}}
        );
     }//if have react and want remove it 
     else if(["","null","undefined"].includes(react)){
        await this.commentDB.updateOne({_id:iduser},{
         $pull: {react:comment.react?[existingIndex]:undefined} // لما بدخل الداتا بيز ال اوبجيكت مش بيتشال بتاع الرياكشن 
        })
     }
     else{
        //new reaction
        await this.commentDB.update({_id:id},{
            $push:{
                react:{
                reactions:react,
                user:iduser
                }
            }
        })}
    
        return res.sendStatus(204)
    }
    freezcomment=async(req:Request,res:Response)=>{
        const {id}=req.params
        const comment=await this.commentDB.findCommentWithId(id as string)
        if(!comment){
            throw new conflict("comment not found")
        }
        if(comment.UserId!==req.user?.id){
            throw new conflict("you are not authorized")
        }
        await this.commentDB.updateOne({_id:id},{freez:true})
        res.status(200).json({message:"comment freezed successfully",comment:comment})
    }
    updatecomment=async(req:Request,res:Response)=>{
    const {id}=req.params
    const content=req.body
    if(!content){
      throw new forbaddiendata("not data to update")
    }
    const comment=await this.commentDB.findone({_id:id})
    if(!comment){
      throw new notfound("no comment here")
    }
    if(comment.UserId!=req.user?.id){
      throw new conflict("you are not owner")
    }
    await this.commentDB.updateOne({_id:id},content)
    res.status(200).json({massage:"update comment success",success:true,comment:comment})
    }
    getcomment=async(req:Request,res:Response)=>{
    const{id}=req.params
    const comment=await this.commentDB.findone({_id:id},{},{populate:[{path:"UserId",select:'fname lname'},{path:"idpost"}]})
    res.status(200).json({message:"done",comment:comment})
    }
}
export default new CommentClass()