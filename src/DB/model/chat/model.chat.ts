import { model } from "mongoose";
import { ChatSchema } from "./schema.chat";
import { IChat } from "../../../utils/common/interface";
export const Chat=model<IChat>('Chat',ChatSchema)