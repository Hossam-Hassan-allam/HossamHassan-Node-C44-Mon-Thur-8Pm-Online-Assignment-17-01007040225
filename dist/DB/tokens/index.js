"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const tokenschema = new mongoose_1.Schema({
    id: String,
    token: String,
    expirsIn: Date
});
const Token = (0, mongoose_1.model)('token', tokenschema);
exports.default = Token;
