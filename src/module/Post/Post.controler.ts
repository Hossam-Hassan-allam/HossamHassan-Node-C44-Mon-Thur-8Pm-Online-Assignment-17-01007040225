import { Router } from "express";
import POstclass  from "./Post.service";
import { checktoken } from "../../madelware/checkmaddiler";
import commentcontroler from "../comment/comment.controler"
const router= Router()
router.use('/:postId/comment',commentcontroler)
router.post('/creatpost',checktoken(),POstclass.creat)
router.patch("/:id",checktoken(),POstclass.reaction)
router.get('/:id',POstclass.getpost)
router.delete('/:id',checktoken(),POstclass.deletepost)
router.patch('/:id',checktoken(),POstclass.freezpost)
router.post('/update/:id',checktoken(),POstclass.updatepost)
export default router