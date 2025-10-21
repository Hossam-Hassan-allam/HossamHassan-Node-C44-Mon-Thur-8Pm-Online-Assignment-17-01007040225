"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostDataFactory = void 0;
const entity_1 = require("../entity");
class PostDataFactory {
    constructor() {
        this.Factordata = (Data, user) => {
            const post = new entity_1.PostEntity();
            post.authorId = user.id; // make sure your IUser has _id
            post.content = Data.content;
            post.react = [];
            post.title = Data.title;
            if (Data.tags) {
                post.tags = Data.tags;
            }
            return post;
        };
        this.FactorUpdateData = (Data) => {
            const post = new entity_1.PostEntity();
            if (Data.content) {
                post.content = Data.content;
            }
            if (Data.title) {
                post.title = Data.title;
            }
            if (Data.tags) {
                post.tags = Data.tags;
            }
            return post;
        };
    }
}
exports.PostDataFactory = PostDataFactory;
