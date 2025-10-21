"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const factory_1 = require("./factory");
const repostry_post_1 = require("../../DB/model/Post/repostry.post");
const error_1 = require("../../utils/error");
const repos_comment_1 = require("../../DB/model/comment/repos.comment");
const repostory_user_1 = __importDefault(require("../../DB/model/user/repostory.user"));
const email_1 = require("../../utils/email");
class Postclass {
    constructor() {
        this.postdatafactory = new factory_1.PostDataFactory();
        this.postDb = new repostry_post_1.postrepostry();
        this.commentDb = new repos_comment_1.ReposatoryComment();
        this.userdb = new repostory_user_1.default();
        this.creat = async (req, res, next) => {
            //get data
            const Data = req.body;
            //pass data to factory  
            const post = this.postdatafactory.Factordata(Data, req.user);
            //get data after factor pass it to DB
            const savepost = await this.postDb.create(post);
            //sent Response
            if (!savepost) {
                throw new error_1.conflict("error can not save post");
            }
            if (savepost.tags) {
                for (const element of savepost.tags) {
                    const user = await this.userdb.findUserById(element.toString());
                    await (0, email_1.sentEmail)({ to: user.email, subject: "mention in post", text: `${req.user?.fname} ${req.user?.lname} mentioned you in post the id post:${savepost.id}` });
                }
            }
            res.status(201).json({ message: "save post success", post: savepost });
        };
        this.reaction = async (req, res) => {
            //get id for post from params
            const { id } = req.params;
            //get react from body
            const { react } = req.body;
            const iduser = req.user?.id;
            const post = await this.postDb.findpostById(id);
            if (!post) {
                throw new error_1.conflict("post not found");
            }
            if (post.freez) {
                throw new error_1.conflict("can not do reaction in this post");
            }
            //found auther for post
            const auther = await this.userdb.findUserById(post.authorId.toString());
            if (auther.blockes?.includes(iduser)) {
                throw new error_1.conflict("you are blocked");
            }
            const existingIndex = post?.react?.findIndex((r) => r.user.toString() == iduser);
            if (existingIndex != -1) {
                await this.postDb.updateOne({ _id: id, "react.user": iduser }, { $set: { "react.$.reactions": react } });
            } //if have react and want remove it 
            else if (["", "null", "undefined"].includes(react)) {
                await this.postDb.updateOne({ _id: iduser }, {
                    $pull: { react: post.react ? [existingIndex] : null } // لما بدخل الداتا بيز ال اوبجيكت مش بيتشال بتاع الرياكشن 
                });
            }
            else {
                //new reaction
                await this.postDb.update({ _id: id }, {
                    $push: {
                        react: {
                            reactions: react,
                            user: iduser
                        }
                    }
                });
            }
            return res.sendStatus(204);
        };
        this.getpost = async (req, res) => {
            const { id } = req.params;
            if (!id) {
                throw new error_1.conflict("bad Request");
            }
            //get post 
            const post = await this.postDb.getOnewithId({ _id: id }, {}, {
                populate: [
                    { path: "authorId", select: "fullName fname lname" },
                    { path: "react.user", select: "fullName fname lname" },
                    { path: "comments", select: "comment", match: { IdParentComment: null } }
                ]
            });
            //sent res
            res.status(200).json({ messsage: "get bost", post: post });
        };
        this.deletepost = async (req, res) => {
            //get data
            const { id } = req.params;
            const post = await this.postDb.findpostById(id);
            if (!post) {
                throw new error_1.conflict("post not found");
            }
            if (post.authorId !== req.user?.id) {
                throw new error_1.conflict("you are not authorized");
            }
            await this.commentDb.deleteall({ idpost: id });
            await this.postDb.deletepost(id);
            res.status(200).json({ message: "post deleted successfully", post: post });
        };
        this.freezpost = async (req, res) => {
            const { id } = req.params;
            const post = await this.postDb.findpostById(id);
            if (!post) {
                throw new error_1.conflict("post not found");
            }
            if (post.authorId !== req.user?.id) {
                throw new error_1.conflict("you are not authorized");
            }
            await this.postDb.updateOne({ _id: id }, { freez: true });
            res.status(200).json({ message: "post freezed successfully", post: post });
        };
        this.updatepost = async (req, res) => {
            const { id } = req.params;
            const updatedata = req.body;
            if (!updatedata) {
                throw new error_1.forbaddiendata("no data to update");
            }
            const post = await this.postDb.findpostById(id);
            if (!post) {
                throw new error_1.conflict("post not found");
            }
            console.log(post.authorId, req.user?.id);
            if (post.authorId != req.user?.id) {
                throw new error_1.conflict("you are not authorized");
            }
            const postdata = this.postdatafactory.FactorUpdateData(updatedata);
            await this.postDb.updateOne({ _id: id }, postdata);
            res.status(200).json({ message: "post updatted successfully", post: post });
        };
    }
}
exports.default = new Postclass();
