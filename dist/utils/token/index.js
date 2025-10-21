"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.checktokens = exports.GenerateToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const GenerateToken = ({ payload, options }) => {
    return jsonwebtoken_1.default.sign(payload, "kjdfvjdflvjildfjbildfbildfjvjv", options);
};
exports.GenerateToken = GenerateToken;
const checktokens = (token, secretkey = "kjdfvjdflvjildfjbildfbildfjvjv") => {
    return jsonwebtoken_1.default.verify(token, secretkey);
};
exports.checktokens = checktokens;
