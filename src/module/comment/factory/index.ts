import { React } from "../../../utils/common/enum";
import { Icomment, IPost, IUser } from "../../../utils/common/interface";
import { dtocomment } from "../dto.comment";
import { CommentEntity } from "../entoty";
import { ObjectId } from "mongoose";
export class CommentFactorData {
  factorData = (data: dtocomment, user: IUser, post: IPost, comm?: Icomment) => {
    const comment = new CommentEntity()
    comment.UserId = user.id as ObjectId   // لو في mongoose بيكون `_id` مش `id`
    comment.comment = data.comment
    comment.react = []
    comment.idpost = post.id as ObjectId
    comment.IdParentComment=comm?.id as ObjectId||null
    return comment   
  }
}
