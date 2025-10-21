"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_serveice_1 = __importDefault(require("./auth.serveice"));
const valdation_medalware_1 = require("../../madelware/valdation.medalware");
const checkmaddiler_1 = require("../../madelware/checkmaddiler");
const auth_valdation_1 = require("./auth.valdation");
const router = (0, express_1.Router)();
router.post("/register", (0, valdation_medalware_1.isvalid)(auth_valdation_1.valdation), auth_serveice_1.default.register);
router.post('/verfiyaccount', auth_serveice_1.default.isverfiy);
router.post('/login', auth_serveice_1.default.LogIn);
router.put('/updatepassword', (0, checkmaddiler_1.checktoken)(), auth_serveice_1.default.updatepassword); // عارف محتاج اهمل لكل api validation بس المشكله معايا الوقت 
router.put('/updateprofile', (0, valdation_medalware_1.isvalid)(auth_valdation_1.updateprofilevaldation), (0, checkmaddiler_1.checktoken)(), auth_serveice_1.default.updateprofile);
exports.default = router;
