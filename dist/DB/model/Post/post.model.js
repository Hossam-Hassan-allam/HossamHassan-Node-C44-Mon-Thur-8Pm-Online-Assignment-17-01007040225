"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const post_schema_1 = require("./post.schema");
const Post = (0, mongoose_1.model)("Post", post_schema_1.schemapost);
exports.default = Post;
