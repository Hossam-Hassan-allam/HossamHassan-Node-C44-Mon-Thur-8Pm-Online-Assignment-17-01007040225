import { Gender } from "../../utils/common/enum/index";
export interface RegisterDto{
  fullName:string,
  email:string,
  password:string,
  gender:Gender,
  phoneNumber:string,
}

export interface IsVerfy{
  otp:string,
  email:string
}
export interface LogInDTO{
  email:string,
  password:string
}
export interface updatePassword{
  password:string,
  confirmpassword:string,
  oldpassword:string
}
export interface updateProfile{
  fullName?:string,
  phoneNumber?:string,
}
export interface updateEmail{
  email:string,
  password:string
}

