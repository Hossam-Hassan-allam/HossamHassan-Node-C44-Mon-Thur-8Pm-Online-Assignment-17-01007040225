"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.checktoken = void 0;
const repostory_user_1 = __importDefault(require("../DB/model/user/repostory.user"));
const error_1 = require("../utils/error");
const token_1 = require("../utils/token");
const checktoken = () => {
    return async (req, res, next) => {
        const token = req.headers.authorization;
        if (!token) {
            throw new error_1.conflict("not found token");
        }
        const decoded = (0, token_1.checktokens)(token);
        if (!decoded || !decoded._id) {
            throw new error_1.conflict("invalid token");
        }
        const userrepo = new repostory_user_1.default();
        const user = await userrepo.findone({ _id: decoded._id }, {}, {
            populate: {
                path: "friends",
                select: "fullName fname lname"
            }
        });
        if (!user) {
            throw new error_1.conflict("user not found");
        }
        req.user = user;
        next();
    };
};
exports.checktoken = checktoken;
