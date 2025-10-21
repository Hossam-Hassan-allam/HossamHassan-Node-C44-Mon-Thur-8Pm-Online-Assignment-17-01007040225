import { Router } from "express";
import CommentClass from "./comment.service";
import { checktoken } from "../../madelware/checkmaddiler";

const router=Router({mergeParams:true})
router.post('{/:id}',checktoken(),CommentClass.createcomment)
router.get('/:id',checktoken(),CommentClass.commentreplay)
router.get('/getcomment/:id',checktoken(),CommentClass.getcomment)
router.delete('/:id',checktoken(),CommentClass.deletecomment)
router.patch('/:id',checktoken(),CommentClass.reaction)
router.patch('/freez/:id',checktoken(),CommentClass.freezcomment)
router.post('/comment/:id',checktoken(),CommentClass.updatecomment)
export default router 