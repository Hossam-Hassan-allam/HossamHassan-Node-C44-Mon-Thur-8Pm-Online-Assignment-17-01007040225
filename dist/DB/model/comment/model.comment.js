"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Comment = void 0;
const mongoose_1 = require("mongoose");
const schema_comment_1 = require("./schema.comment");
exports.Comment = (0, mongoose_1.model)("Comment", schema_comment_1.CommentSchema);
