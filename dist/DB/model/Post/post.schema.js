"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schemapost = void 0;
const mongoose_1 = require("mongoose");
const enum_1 = require("../../../utils/common/enum");
const reactionsschema = new mongoose_1.Schema({
    reactions: {
        type: Number,
        enum: enum_1.React
    },
    user: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
}, { timestamps: true });
exports.schemapost = new mongoose_1.Schema({
    authorId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    comments: [{
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "Comment",
        }],
    tags: [{
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "User"
        }],
    title: { type: String },
    content: { type: String },
    react: [reactionsschema],
    freez: { type: Boolean, default: false }
}, { timestamps: true });
