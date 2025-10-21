import { Gender,Role } from "../../../utils/common/enum";
import { hashPassword,hashphoneNumber } from "../../../utils/hash";
import { generateExpireOtp,generateOtp } from "../../../utils/otp";
import { RegisterDto, updatePassword,updateProfile,updateEmail } from "../dto.auth";
import {user} from "../entity/index";

export class Factory{
    redisterfactory(data:RegisterDto){
        const User=new user()
        User.fullName=data.fullName
        User.email=data.email
        User.password=hashPassword(data.password)
        User.phoneNumber=hashphoneNumber(data.phoneNumber)
        User.gender=data.gender as Gender.MALE
        User.role=Role.USER
        User.expireOtp=generateExpireOtp()
        User.otp=generateOtp() as unknown as string
        User.cradantialupdateAt=new Date()
        return User
    }
    updatedatafactory(data:updatePassword){
        const User=new user()
        User.password=hashPassword(data.password)
        return User; 
    }
    updateprofilefactory(data: updateProfile) {
        const update = new user();
        if (data.fullName) {update.fname = data.fullName.split(" ")[0] as string;
            update.lname=data.fullName.split(" ")[1] as string
        }
        if (data.phoneNumber) update.phoneNumber = data.phoneNumber;
        return update; 
      }
      updateemailfactory(data:updateEmail){
        const update=new user()
        update.email=data.email
        return update
      }
      
}