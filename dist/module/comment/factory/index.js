"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentFactorData = void 0;
const entoty_1 = require("../entoty");
class CommentFactorData {
    constructor() {
        this.factorData = (data, user, post, comm) => {
            const comment = new entoty_1.CommentEntity();
            comment.UserId = user.id; // لو في mongoose بيكون `_id` مش `id`
            comment.comment = data.comment;
            comment.react = [];
            comment.idpost = post.id;
            comment.IdParentComment = comm?.id || null;
            return comment;
        };
    }
}
exports.CommentFactorData = CommentFactorData;
