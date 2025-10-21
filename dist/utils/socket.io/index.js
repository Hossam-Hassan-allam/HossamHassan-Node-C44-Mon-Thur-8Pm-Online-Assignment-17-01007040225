"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initsocket = void 0;
const socket_io_1 = require("socket.io");
const midelware_1 = require("./midelware");
const model_massage_1 = require("../../DB/model/massage/model.massage");
const model_chat_1 = require("../../DB/model/chat/model.chat");
const useronline = new Map();
const initsocket = (server) => {
    const io = new socket_io_1.Server(server, { cors: { origin: "*" } });
    io.use(midelware_1.auth);
    io.on("connection", async (socket) => {
        useronline.set(socket.data.user.id, socket.id);
        socket.on('sendMessage', async (data) => {
            const reciver = useronline.get(data.destId);
            socket.emit('successMessage', data);
            socket.to(reciver).emit('receiveMessage', data);
            //save&create massages in db 
            const message = new model_massage_1.massage({
                sender: socket.data.user.id,
                content: data.message
            });
            await message.save();
            console.log(message);
            //check they not have chat 
            const chat = await model_chat_1.Chat.findOne({ users: { $all: [socket.data.user.id, data.destId] } });
            if (!chat) {
                const newchat = new model_chat_1.Chat({
                    users: [socket.data.user.id, data.destId],
                    messages: [message.id]
                });
                await newchat.save();
            }
            else {
                chat.messages.push(message.id);
                await chat.save();
            }
        });
    });
};
exports.initsocket = initsocket;
