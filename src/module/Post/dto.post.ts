import { ObjectId } from "mongoose"
import { React } from "../../utils/common/enum"
export interface PostDto {
title:string,
reactions:React,
content:string,
tags?:ObjectId[]
}
export interface PostDtoUpdate {
title?:string,
content?:string,
tags?:ObjectId[]
}
