"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isvalid = void 0;
const error_1 = require("../utils/error");
const isvalid = (checkdata) => {
    return (req, res, next) => {
        let data = { ...req.body, ...req.params, ...req.query };
        const result = checkdata.safeParse(data);
        let errormassege;
        if (!result.success) {
            errormassege = result.error.issues.map((issue) => {
                let path = issue.path;
                let message = issue.message;
                return { path, message };
            });
            errormassege = JSON.stringify(errormassege);
            throw new error_1.wrongdata(errormassege);
        }
        next();
    };
};
exports.isvalid = isvalid;
