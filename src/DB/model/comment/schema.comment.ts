import { Schema } from "mongoose";
import { Icomment } from "../../../utils/common/interface";
import { React } from "../../../utils/common/enum";

const reactionsschema = new Schema({
  reactions: {
    type: Number,
    enum: React,
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
}, { timestamps: true });

export const CommentSchema = new Schema<Icomment>({
  comment: { type: String },

  // Correct way: just use ObjectId directly
  idpost: {
    type: Schema.Types.ObjectId,
    ref: "Post",
    required: true,
  },

  UserId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  react: [reactionsschema],

  IdParentComment:
    {
      type: Schema.Types.ObjectId,
      ref: "Comment",
      required: false, // parent is optional, only for replies
    },
    freez:{type:Boolean,default:false}
  
}, { timestamps: true ,toJSON:{virtuals:true},toObject:{virtuals:true} });
CommentSchema.virtual("replay",{
  ref:"Comment",
  localField:"_id",
  foreignField:"IdParentComment"
})
CommentSchema.pre("deleteOne",async function(next){
  const filter=this.getFilter()
  const replies=await this.model.find({IdParentComment:filter._id})
  if(replies.length){
    for(const reply of replies){
      await this.model.deleteOne({_id:reply._id})
    }
  }
  next()
})