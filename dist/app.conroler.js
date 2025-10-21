"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const connectDB_1 = __importDefault(require("./DB/connectDB"));
const auth_controler_1 = __importDefault(require("./module/auth/auth.controler"));
const Post_controler_1 = __importDefault(require("./module/Post/Post.controler"));
const comment_controler_1 = __importDefault(require("./module/comment/comment.controler"));
const chat_controler_1 = __importDefault(require("./module/chat/chat.controler"));
const user_conttroler_1 = __importDefault(require("./module/user/user.conttroler"));
const cors_1 = __importDefault(require("cors"));
function applcation(app, express) {
    (0, connectDB_1.default)();
    //barse data from row body
    app.use(express.json());
    app.use((0, cors_1.default)({ origin: "*" }));
    app.use("/auth", auth_controler_1.default);
    app.use('/post', Post_controler_1.default);
    app.use('/comment', comment_controler_1.default);
    app.use('/user', user_conttroler_1.default);
    app.use('/chat', chat_controler_1.default);
    app.use("/{*dummy}", (req, res, next) => {
        res.status(404).json({ mesage: "page not found", success: false });
    });
    app.use((err, req, res, next) => {
        return res.status(500).json({ message: err.message, where: err.stack });
    });
}
exports.default = applcation;
