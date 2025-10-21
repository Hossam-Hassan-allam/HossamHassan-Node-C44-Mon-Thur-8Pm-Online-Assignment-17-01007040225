import { Router } from "express";
import AuthService from "./auth.serveice";
import { isvalid } from "../../madelware/valdation.medalware";
import { checktoken } from "../../madelware/checkmaddiler";
import { valdation,updateprofilevaldation } from "./auth.valdation";
const router=Router()
router.post("/register",isvalid(valdation),AuthService.register)
router.post('/verfiyaccount',AuthService.isverfiy)
router.post('/login',AuthService.LogIn)
router.put('/updatepassword',checktoken(),AuthService.updatepassword) // عارف محتاج اهمل لكل api validation بس المشكله معايا الوقت 
router.put('/updateprofile',isvalid(updateprofilevaldation),checktoken(),AuthService.updateprofile)
export default router