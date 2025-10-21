"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentSchema = void 0;
const mongoose_1 = require("mongoose");
const enum_1 = require("../../../utils/common/enum");
const reactionsschema = new mongoose_1.Schema({
    reactions: {
        type: Number,
        enum: enum_1.React,
    },
    user: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
}, { timestamps: true });
exports.CommentSchema = new mongoose_1.Schema({
    comment: { type: String },
    // Correct way: just use ObjectId directly
    idpost: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Post",
        required: true,
    },
    UserId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    react: [reactionsschema],
    IdParentComment: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Comment",
        required: false, // parent is optional, only for replies
    },
    freez: { type: Boolean, default: false }
}, { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } });
exports.CommentSchema.virtual("replay", {
    ref: "Comment",
    localField: "_id",
    foreignField: "IdParentComment"
});
exports.CommentSchema.pre("deleteOne", async function (next) {
    const filter = this.getFilter();
    const replies = await this.model.find({ IdParentComment: filter._id });
    if (replies.length) {
        for (const reply of replies) {
            await this.model.deleteOne({ _id: reply._id });
        }
    }
    next();
});
