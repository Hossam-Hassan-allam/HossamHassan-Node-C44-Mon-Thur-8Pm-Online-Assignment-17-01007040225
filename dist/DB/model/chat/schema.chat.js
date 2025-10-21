"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatSchema = void 0;
const mongoose_1 = require("mongoose");
exports.ChatSchema = new mongoose_1.Schema({
    users: [{ type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true }],
    messages: [{ type: mongoose_1.Schema.Types.ObjectId, ref: "Massage" }],
}, { timestamps: true });
