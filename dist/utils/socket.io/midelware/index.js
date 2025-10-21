"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.auth = void 0;
const repostory_user_1 = __importDefault(require("../../../DB/model/user/repostory.user"));
const error_1 = require("../../error");
const token_1 = require("../../token");
const auth = async (socket, next) => {
    try {
        const { authorization } = socket.handshake.auth;
        const payload = (0, token_1.checktokens)(authorization);
        const dbuser = new repostory_user_1.default();
        const user = await dbuser.findUserById(payload._id);
        if (!user) {
            next(new error_1.notfound("user not found"));
        }
        console.log(user);
        socket.data.user = user;
        next();
    }
    catch (error) {
        next(error);
    }
};
exports.auth = auth;
