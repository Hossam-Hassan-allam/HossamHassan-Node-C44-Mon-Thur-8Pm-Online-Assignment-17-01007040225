import { ObjectId } from "mongoose";
import { IUser } from "../../../utils/common/interface";
import { PostDto, PostDtoUpdate } from "../dto.post";
import { PostEntity } from "../entity";

export class PostDataFactory {
    Factordata = (Data: PostDto, user: IUser): PostEntity => {
        const post = new PostEntity();
        post.authorId = user.id as ObjectId  // make sure your IUser has _id
        post.content = Data.content;
        post.react = [];
        post.title = Data.title;
        if(Data.tags){
            post.tags=Data.tags
        }
        return post;
    };
    FactorUpdateData=(Data: PostDtoUpdate): PostEntity => {
        const post = new PostEntity();
        if(Data.content){
            post.content = Data.content;
        }
       if(Data.title){
         post.title = Data.title;
       }
        if(Data.tags){
            post.tags=Data.tags
        }
        return post;
    }
}
