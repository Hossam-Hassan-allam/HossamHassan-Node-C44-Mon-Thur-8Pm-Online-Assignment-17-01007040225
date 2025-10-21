import { Icomment } from "../../../utils/common/interface";
import abstrctRepostory from "../../repostory";
import { Comment } from "./model.comment";
export class ReposatoryComment extends abstrctRepostory<Icomment> {
    constructor() {
        super(Comment)
    }
    async findCommentWithId(id:string){
      return await this.model.findById(id)
    }
    async deletewithid(id:string){
      return await this.model.deleteOne({_id:id})
    }
    async deleteall(filter:any,option?:any){
      return await this.model.deleteMany(filter,option)
    }
    async updateOne(filter:any,update:any){
      return await this.model.updateOne(filter,update)
    }
} 