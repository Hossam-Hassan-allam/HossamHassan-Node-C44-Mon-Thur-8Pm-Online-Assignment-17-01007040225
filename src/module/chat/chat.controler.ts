import { Router } from "express";
import { checktoken } from "../../madelware/checkmaddiler";
import Chat from './chat.service'
const router=Router()
router.get('/:id',checktoken(),Chat.gitchat)
export default router