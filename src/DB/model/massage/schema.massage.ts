import { Schema } from "mongoose";
import { IMessage } from "../../../utils/common/interface";

export const MessageSchema = new Schema<IMessage>(
  {
    sender: { type: Schema.Types.ObjectId, ref: "User", required: true },
    content:{type:String,required:true}
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);