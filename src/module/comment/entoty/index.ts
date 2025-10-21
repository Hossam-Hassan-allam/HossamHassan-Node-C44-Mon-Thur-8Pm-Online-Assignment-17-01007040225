import { ObjectId } from "mongoose";
import { React } from "../../../utils/common/enum";
export class CommentEntity{
comment!:string
idpost!:ObjectId
UserId!:ObjectId
react!:React[]
IdParentComment!:ObjectId
}