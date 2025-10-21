import {z} from 'zod'
import {RegisterDto, updateProfile} from '../auth/dto.auth'
import { Gender } from '../../utils/common/enum'
export const valdation= z.object <RegisterDto>({
fullName:z.string().min(2).max(20)  as unknown as string,
email:z.email() as unknown as string,
password:z.string().min(9)  as unknown as string,
gender:z.enum(Gender) as unknown as Gender,
phoneNumber:z.string().min(11) as unknown as string
})
export const updateprofilevaldation=z.object<updateProfile>({   
fullName:z.string().min(2).max(20).optional()  as unknown as string,
phoneNumber:z.string().min(11).optional() as unknown as string
})