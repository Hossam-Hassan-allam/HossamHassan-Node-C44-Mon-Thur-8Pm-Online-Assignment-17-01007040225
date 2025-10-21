import { model } from "mongoose";
import { MessageSchema } from "./schema.massage";
import { IMessage } from "../../../utils/common/interface";

export const massage=model<IMessage>('Massage', MessageSchema)