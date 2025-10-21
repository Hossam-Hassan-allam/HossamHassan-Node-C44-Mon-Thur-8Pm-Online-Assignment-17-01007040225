"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateprofilevaldation = exports.valdation = void 0;
const zod_1 = require("zod");
const enum_1 = require("../../utils/common/enum");
exports.valdation = zod_1.z.object({
    fullName: zod_1.z.string().min(2).max(20),
    email: zod_1.z.email(),
    password: zod_1.z.string().min(9),
    gender: zod_1.z.enum(enum_1.Gender),
    phoneNumber: zod_1.z.string().min(11)
});
exports.updateprofilevaldation = zod_1.z.object({
    fullName: zod_1.z.string().min(2).max(20).optional(),
    phoneNumber: zod_1.z.string().min(11).optional()
});
