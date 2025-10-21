"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Post_service_1 = __importDefault(require("./Post.service"));
const checkmaddiler_1 = require("../../madelware/checkmaddiler");
const comment_controler_1 = __importDefault(require("../comment/comment.controler"));
const router = (0, express_1.Router)();
router.use('/:postId/comment', comment_controler_1.default);
router.post('/creatpost', (0, checkmaddiler_1.checktoken)(), Post_service_1.default.creat);
router.patch("/:id", (0, checkmaddiler_1.checktoken)(), Post_service_1.default.reaction);
router.get('/:id', Post_service_1.default.getpost);
router.delete('/:id', (0, checkmaddiler_1.checktoken)(), Post_service_1.default.deletepost);
router.patch('/:id', (0, checkmaddiler_1.checktoken)(), Post_service_1.default.freezpost);
router.post('/update/:id', (0, checkmaddiler_1.checktoken)(), Post_service_1.default.updatepost);
exports.default = router;
