import { Router } from "express";
import { checktoken } from "../../madelware/checkmaddiler";
import { blockuser, deletefriend, gitprofile} from "./user.service";
const router=Router()
router.get('/profile',checktoken(),gitprofile)
router.put('/profile/:id',checktoken(),blockuser)
router.delete('/profile/:id',checktoken(),deletefriend)
export default router