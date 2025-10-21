"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.massage = void 0;
const mongoose_1 = require("mongoose");
const schema_massage_1 = require("./schema.massage");
exports.massage = (0, mongoose_1.model)('Massage', schema_massage_1.MessageSchema);
