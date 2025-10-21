import { model, Schema } from "mongoose"
const tokenschema=new Schema({
    id:String,
    token:String,
    expirsIn:Date
})
const Token=model('token',tokenschema)
export default Token