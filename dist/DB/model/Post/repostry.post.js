"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.postrepostry = void 0;
const repostory_1 = __importDefault(require("../../repostory"));
const post_model_1 = __importDefault(require("./post.model"));
class postrepostry extends repostory_1.default {
    constructor() {
        super(post_model_1.default);
    }
    async findpostById(id) {
        return await this.model.findById(id);
    }
    async updateOne(filter, update) {
        return this.model.updateOne(filter, update);
    }
    async getOnewithId(filter, projection, options) {
        return this.model.findOne(filter, projection, options);
    }
    async deletepost(id) {
        return this.model.findByIdAndDelete(id);
    }
}
exports.postrepostry = postrepostry;
