import { IPost } from "../../../utils/common/interface";
import abstrctRepostory from '../../repostory'
import Post  from "./post.model";
export class postrepostry extends abstrctRepostory <IPost>{
constructor(){
    super(Post)
}
  async findpostById(id:string){
        return await this.model.findById(id)
    }
      async updateOne(filter: any, update: any) {
    return this.model.updateOne(filter, update);
  }
  async getOnewithId(filter:any,projection?:any,options?:any){
  return this.model.findOne(filter,projection,options)
  }
  async deletepost(id:string){
    return this.model.findByIdAndDelete(id)
  }
}