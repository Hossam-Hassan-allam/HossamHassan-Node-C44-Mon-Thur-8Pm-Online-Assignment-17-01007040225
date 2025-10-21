"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const comment_service_1 = __importDefault(require("./comment.service"));
const checkmaddiler_1 = require("../../madelware/checkmaddiler");
const router = (0, express_1.Router)({ mergeParams: true });
router.post('{/:id}', (0, checkmaddiler_1.checktoken)(), comment_service_1.default.createcomment);
router.get('/:id', (0, checkmaddiler_1.checktoken)(), comment_service_1.default.commentreplay);
router.get('/getcomment/:id', (0, checkmaddiler_1.checktoken)(), comment_service_1.default.getcomment);
router.delete('/:id', (0, checkmaddiler_1.checktoken)(), comment_service_1.default.deletecomment);
router.patch('/:id', (0, checkmaddiler_1.checktoken)(), comment_service_1.default.reaction);
router.patch('/freez/:id', (0, checkmaddiler_1.checktoken)(), comment_service_1.default.freezcomment);
router.post('/comment/:id', (0, checkmaddiler_1.checktoken)(), comment_service_1.default.updatecomment);
exports.default = router;
