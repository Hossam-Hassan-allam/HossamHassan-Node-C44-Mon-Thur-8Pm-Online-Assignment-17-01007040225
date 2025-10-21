import { Schema } from "mongoose";
import {IChat} from "../../../utils/common/interface";
export const ChatSchema = new Schema<IChat>(
  {
    users:[{type:Schema.Types.ObjectId,ref:"User",required:true}],
    messages:[{type:Schema.Types.ObjectId,ref:"Massage"}],
  },
  { timestamps: true }
);