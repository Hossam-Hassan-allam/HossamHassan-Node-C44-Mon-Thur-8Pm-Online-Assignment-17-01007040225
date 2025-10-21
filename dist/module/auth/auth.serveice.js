"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("../../utils/error/index");
const repostory_user_1 = __importDefault(require("../../DB/model/user/repostory.user"));
const factory_1 = require("./factory");
const hash_1 = require("../../utils/hash");
const token_1 = require("../../utils/token");
class AuthService {
    constructor() {
        this.userRepostory = new repostory_user_1.default();
        this.factory = new factory_1.Factory();
        this.register = async (req, res, next) => {
            const registerDto = req.body;
            //check excit or not
            const userexcit = await this.userRepostory.findUserByEmail(registerDto.email);
            if (userexcit) {
                throw new index_1.conflict("user alryde excit");
            }
            //factor data
            const user = this.factory.redisterfactory(registerDto);
            //add to data base
            await this.userRepostory.create(user);
            res.status(200).json({ message: "sent otp to your email", success: true });
        };
        //verfy account
        this.isverfiy = async (req, res, next) => {
            const data = req.body;
            //check userexcit
            const userexcit = await this.userRepostory.findUserByEmail(data.email);
            if (!userexcit) {
                throw new index_1.notfound("user not found");
            }
            //check otp t or f 
            if (userexcit.otp != data.otp) {
                throw new index_1.wrongdata("not correct otp");
            }
            //check expire otp 
            const dateexpired = userexcit.expireOtp;
            if (Date.now() > dateexpired.getTime()) {
                throw new index_1.conflict("otp is expire");
            }
            //sent res 204 not have data
            await this.userRepostory.update({ email: userexcit.email }, { isVerified: true, otp: "", expireOtp: Date.now() });
            res.sendStatus(204);
        };
        this.LogIn = async (req, res, next) => {
            //get data from fe
            const data = req.body;
            //check user excit
            const userexcit = await this.userRepostory.findUserByEmail(data.email);
            if (!userexcit) {
                throw new index_1.notfound("user not found");
            }
            //check hash pass
            const checkpass = await (0, hash_1.comparePassword)(data.password, userexcit.password);
            if (!checkpass) {
                throw new index_1.forbaddiendata("wrong data");
            }
            // generat token
            const token = (0, token_1.GenerateToken)({ payload: { _id: userexcit.id, role: userexcit.role }, options: { expiresIn: '1d' } });
            //refreach token
            const refreachtoken = (0, token_1.GenerateToken)({ payload: { _id: userexcit.id, role: userexcit.role }, options: { expiresIn: '2m' } });
            //sent Response
            res.status(200).json({
                message: "log in success",
                success: true,
                data: {
                    accessToken: token,
                    refrtoken: refreachtoken
                }
            });
        };
        this.updatepassword = async (req, res, next) => {
            const data = req.body;
            const user = req.user;
            //check hash pass
            const checkpass = await (0, hash_1.comparePassword)(data.oldpassword, user.password);
            if (!checkpass) {
                throw new index_1.forbaddiendata("wrong password");
            }
            //check confirm pass
            if (data.password != data.confirmpassword) {
                throw new index_1.forbaddiendata("password not match");
            }
            const updatepassword = this.factory.updatedatafactory(data);
            const updateduser = await this.userRepostory.update({ email: user.email }, updatepassword);
            res.status(200).json({ message: "update password success", success: true });
        };
        this.updateprofile = async (req, res, next) => {
            //get new data from fe
            const data = req.body;
            if (!data.fullName && !data.phoneNumber) {
                throw new index_1.wrongdata("enter data to update");
            }
            const user = req.user;
            const updateprofile = this.factory.updateprofilefactory(data);
            const updateduser = await this.userRepostory.update({ email: user.email }, updateprofile);
            res.status(200).json({ message: "update profile success", success: true, updateduser: updateduser });
        };
        this.updateemail = async (req, res, next) => {
            const data = req.body;
            const user = req.user;
            if (req.user?.password != data.password) {
                throw new index_1.wrongdata("not coorect password");
            }
            const updateemail = this.factory.updateemailfactory(data);
            const updateduser = await this.userRepostory.update({ email: user.email }, updateemail);
            res.status(200).json({ message: "update email success", success: true });
        };
    }
}
exports.default = new AuthService();
