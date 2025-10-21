"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deletefriend = exports.blockuser = exports.gitprofile = void 0;
const error_1 = require("../../utils/error");
const user_model_1 = __importDefault(require("../../DB/model/user/user.model"));
const gitprofile = async (req, res, next) => {
    const data = req.user;
    res.status(200).json({ success: true, data: {
            user: data
        } });
};
exports.gitprofile = gitprofile;
const blockuser = async (req, res, next) => {
    const { id } = req.params;
    if (!id) {
        throw new error_1.conflict("bad Request");
    }
    const user = await user_model_1.default.findOne({ _id: id });
    if (!user) {
        throw new error_1.conflict("user not found");
    }
    if (req.user?.blockes?.includes(user._id)) {
        throw new error_1.conflict("user is already blocked");
    }
    const updateuser = await user_model_1.default.findByIdAndUpdate(req.user?.id, { $addToSet: { blockes: user._id }, $pull: { friends: user._id } }, { new: true });
    if (!updateuser) {
        throw new error_1.notfound("user not found");
    }
    res.status(200).json({ message: "user blocked successfully", user: updateuser });
};
exports.blockuser = blockuser;
const deletefriend = async (req, res, next) => {
    const { id } = req.params;
    if (!id) {
        throw new error_1.conflict("bad Request");
    }
    const user = await user_model_1.default.findOne({ _id: id });
    if (!user) {
        throw new error_1.conflict("user not found");
    }
    if (!req.user?.friends?.includes(user._id)) {
        throw new error_1.conflict("user not frinds");
    }
    const updateuser = await user_model_1.default.findByIdAndUpdate(req.user?.id, { $pull: { friends: user._id } }, { new: true });
    res.status(200).json({ message: "user deleted successfully", user: updateuser });
};
exports.deletefriend = deletefriend;
