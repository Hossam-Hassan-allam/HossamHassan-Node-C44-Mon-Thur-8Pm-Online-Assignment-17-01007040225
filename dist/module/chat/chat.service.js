"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const model_chat_1 = require("../../DB/model/chat/model.chat");
class Chatclass {
    constructor() {
        this.gitchat = async (req, res, next) => {
            try {
                const iduser = req.user?.id;
                const { id } = req.params;
                const chat = await model_chat_1.Chat.findOne({ users: { $all: [id, iduser] } })
                    .populate({
                    path: "messages"
                });
                res.status(201).json({ massage: "return success", success: true, data: {
                        chat
                    } });
            }
            catch (error) {
                console.error(error);
                next(error);
            }
        };
    }
}
exports.default = new Chatclass();
