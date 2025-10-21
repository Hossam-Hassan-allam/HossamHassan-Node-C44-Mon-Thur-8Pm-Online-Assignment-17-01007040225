import { ObjectId } from "mongoose";
import { Gender, React, Role } from "../../../utils/common/enum/index";
import { JwtPayload } from "jsonwebtoken";
export interface Attachment{
  url:string,
  id:string
}
export interface Icomment{
  idpost:ObjectId,
  IdParentComment:ObjectId,
  comment:string,
  UserId:ObjectId,
  attachment:Attachment,
  react:React[]
  id:ObjectId
  freez:boolean
}
export interface IUser{
  fname?:string,
  lname?:string,
  email:string,
  password:string,
  otp?:string,
  expireOtp?:Date,
  isVerified:boolean,
  role:Role,
  gender:Gender,
  cradantialupdateAt?:Date,
  phoneNumber:string,
  id?:ObjectId,
  friends?:ObjectId[]
  blockes?:ObjectId[]
}
export interface payload extends JwtPayload{
  _id:string,
  role:string
}
export interface IPost{
  id?: ObjectId;             // Unique identifier
  title: string;           // Post title
  content: string;        // Main body text
  attachment?:Attachment[]   // images records something
  authorId: ObjectId;       // User who created the post
  react?: React[];         // Optional: reactions count
  comments?: ObjectId[];    // Optional: array of comment IDs
  tags?:ObjectId[]
  freez:boolean;
}
export interface IMessage {
  sender:ObjectId;   // user who sent the message
  content:string;
}
export interface IChat{
users:ObjectId[];
messages:ObjectId[];
}
declare module "express"{
  interface Request{
    user?:IUser
  }
}
