"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Factory = void 0;
const enum_1 = require("../../../utils/common/enum");
const hash_1 = require("../../../utils/hash");
const otp_1 = require("../../../utils/otp");
const index_1 = require("../entity/index");
class Factory {
    redisterfactory(data) {
        const User = new index_1.user();
        User.fullName = data.fullName;
        User.email = data.email;
        User.password = (0, hash_1.hashPassword)(data.password);
        User.phoneNumber = (0, hash_1.hashphoneNumber)(data.phoneNumber);
        User.gender = data.gender;
        User.role = enum_1.Role.USER;
        User.expireOtp = (0, otp_1.generateExpireOtp)();
        User.otp = (0, otp_1.generateOtp)();
        User.cradantialupdateAt = new Date();
        return User;
    }
    updatedatafactory(data) {
        const User = new index_1.user();
        User.password = (0, hash_1.hashPassword)(data.password);
        return User;
    }
    updateprofilefactory(data) {
        const update = new index_1.user();
        if (data.fullName) {
            update.fname = data.fullName.split(" ")[0];
            update.lname = data.fullName.split(" ")[1];
        }
        if (data.phoneNumber)
            update.phoneNumber = data.phoneNumber;
        return update;
    }
    updateemailfactory(data) {
        const update = new index_1.user();
        update.email = data.email;
        return update;
    }
}
exports.Factory = Factory;
