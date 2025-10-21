"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Chat = void 0;
const mongoose_1 = require("mongoose");
const schema_chat_1 = require("./schema.chat");
exports.Chat = (0, mongoose_1.model)('Chat', schema_chat_1.ChatSchema);
