"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReposatoryComment = void 0;
const repostory_1 = __importDefault(require("../../repostory"));
const model_comment_1 = require("./model.comment");
class ReposatoryComment extends repostory_1.default {
    constructor() {
        super(model_comment_1.Comment);
    }
    async findCommentWithId(id) {
        return await this.model.findById(id);
    }
    async deletewithid(id) {
        return await this.model.deleteOne({ _id: id });
    }
    async deleteall(filter, option) {
        return await this.model.deleteMany(filter, option);
    }
    async updateOne(filter, update) {
        return await this.model.updateOne(filter, update);
    }
}
exports.ReposatoryComment = ReposatoryComment;
