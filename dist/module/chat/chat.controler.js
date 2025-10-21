"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const checkmaddiler_1 = require("../../madelware/checkmaddiler");
const chat_service_1 = __importDefault(require("./chat.service"));
const router = (0, express_1.Router)();
router.get('/:id', (0, checkmaddiler_1.checktoken)(), chat_service_1.default.gitchat);
exports.default = router;
