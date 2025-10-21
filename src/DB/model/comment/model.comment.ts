import { model } from "mongoose";
import { CommentSchema } from "./schema.comment";
import { Icomment } from "../../../utils/common/interface";
export const Comment=model<Icomment>("Comment",CommentSchema)