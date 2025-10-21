import { ObjectId } from "mongoose"
import { React } from "../../../utils/common/enum"
export class PostEntity{
authorId!:ObjectId 
content!:string
title!:string
react!:React[]
tags!:ObjectId[]
freez!:boolean
}