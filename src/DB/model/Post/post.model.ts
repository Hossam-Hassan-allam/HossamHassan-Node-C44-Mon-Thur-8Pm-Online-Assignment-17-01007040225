import { model } from "mongoose";
import { schemapost } from "./post.schema";
import { IPost } from "../../../utils/common/interface";
const Post = model<IPost>("Post", schemapost);
export default Post;
