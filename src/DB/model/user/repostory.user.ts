import abstrctRepostory from "../../repostory";
import {IUser} from "../../../utils/common/interface/index";
import User from "./user.model";
class userRepostory extends abstrctRepostory<IUser>{
    constructor(){
        super(User)
    }
    
    async findUserByEmail(email:string){
        return await this.model.findOne({email})
    }
    async findUserByPhone(phone:string){
        return await this.model.findOne({phone})
    }
    async findUserById(id:string){
        return await this.model.findById(id)
    }
    async findUserByFullName(fullName:string){
        return await this.model.findOne({fullName})
    }
    async updateOne(filter:any,update:any){
        return await this.model.updateOne(filter,update)
    }
    async findOneAndUpdate(filter:any,update:any,opthion:any){
        return await this.model.findOneAndUpdate(filter,update,opthion)
    }
}
export default userRepostory