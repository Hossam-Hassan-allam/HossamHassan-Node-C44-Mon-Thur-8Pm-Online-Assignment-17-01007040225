import { Schema } from "mongoose";
import { IPost } from "../../../utils/common/interface";
import { React } from "../../../utils/common/enum";

const reactionsschema = new Schema({
  reactions: {
    type: Number,
    enum: React
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
}, { timestamps: true });

export const schemapost = new Schema<IPost>({
  authorId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  comments: [{
    type: Schema.Types.ObjectId,
    ref: "Comment",
  }],
  tags:[{
    type:Schema.Types.ObjectId,
    ref:"User"
  }],
  title: { type: String },
  content: { type: String },
  react: [reactionsschema],
  freez:{type:Boolean,default:false}
}, { timestamps: true });
