"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const error_1 = require("../../utils/error");
const repostry_post_1 = require("../../DB/model/Post/repostry.post");
const repos_comment_1 = require("../../DB/model/comment/repos.comment");
const factory_1 = require("./factory");
const user_model_1 = __importDefault(require("../../DB/model/user/user.model"));
class CommentClass {
    constructor() {
        this.postDb = new repostry_post_1.postrepostry();
        this.commentDB = new repos_comment_1.ReposatoryComment();
        this.factordata = new factory_1.CommentFactorData();
        this.createcomment = async (req, res) => {
            //get data
            const { postId, id } = req.params;
            const comment = req.body;
            if (!comment) {
                throw new error_1.forbaddiendata("write comment first");
            }
            const post = await this.postDb.findpostById(postId);
            if (!post) {
                throw new error_1.notfound("post not found");
            }
            if (post.freez) {
                throw new error_1.conflict("can not add comment in this post");
            }
            const auther = await user_model_1.default.findById(post.authorId);
            if (auther.blockes?.includes(req.user?.id)) {
                throw new error_1.conflict("you are blocked");
            }
            let commentf;
            if (!id) {
                // root comment
                commentf = this.factordata.factorData(comment, req.user, post);
            }
            else {
                // reply to another comment
                const commentP = await this.commentDB.findCommentWithId(id);
                if (!commentP)
                    throw new Error("Parent comment not found");
                commentf = this.factordata.factorData(comment, req.user, post, commentP);
            }
            const comm = await this.commentDB.create(commentf);
            this.postDb.update({ _id: postId }, {
                $push: { comments: comm.id }
            });
            res.status(200).json({ massage: "succfull create comment", comment: comm });
        };
        this.commentreplay = async (req, res) => {
            //get data 
            const { id } = req.params;
            if (!id) {
                throw new error_1.forbaddiendata("where is the id for comment?");
            }
            const comment = await this.commentDB.findone({ _id: id }, {}, { populate: [
                    { path: "replay", select: "comment" }
                ] });
            if (!comment) {
                throw new error_1.notfound("comment not found");
            }
            const auther = await user_model_1.default.findById(comment.UserId);
            if (auther.blockes?.includes(req.user?.id)) {
                throw new error_1.conflict("you are blocked");
            }
            res.status(200).json({ message: "succfull", comment: comment });
        };
        this.deletecomment = async (req, res) => {
            const { id } = req.params;
            if (!id) {
                throw new error_1.forbaddiendata("where is the id for comment?");
            }
            const comment = await this.commentDB.findone({ _id: id }, {}, {
                populate: [
                    { path: "idpost", select: "authorId" }
                ]
            });
            if (comment?.UserId != req.user?.id && comment?.idpost?.authorId?.toString() !== req.user?.id?.toString()) {
                throw new error_1.conflict("you are not authorized");
            }
            if (!comment) {
                throw new error_1.notfound("comment not found");
            }
            await this.commentDB.deletewithid(id);
            await this.postDb.update({ _id: comment.idpost }, {
                $pull: { comments: id }
            });
            res.status(200).json({ message: "succfull delete comment & replay", comment: comment });
        };
        this.reaction = async (req, res) => {
            //get id for comment from params
            const { id } = req.params;
            //get react from body
            const { react } = req.body;
            const iduser = req.user?.id;
            const comment = await this.commentDB.findCommentWithId(id);
            if (!comment) {
                throw new error_1.conflict("comment not found");
            }
            if (comment.freez) {
                throw new error_1.conflict("can not make reaction in this comment");
            }
            const auther = await user_model_1.default.findById(comment.UserId);
            if (auther.blockes?.includes(iduser)) {
                throw new error_1.conflict("you are blocked");
            }
            const existingIndex = comment?.react?.findIndex((r) => r.user.toString() == iduser);
            if (existingIndex != -1) {
                await this.commentDB.updateOne({ _id: id, "react.user": iduser }, { $set: { "react.$.reactions": react } });
            } //if have react and want remove it 
            else if (["", "null", "undefined"].includes(react)) {
                await this.commentDB.updateOne({ _id: iduser }, {
                    $pull: { react: comment.react ? [existingIndex] : undefined } // لما بدخل الداتا بيز ال اوبجيكت مش بيتشال بتاع الرياكشن 
                });
            }
            else {
                //new reaction
                await this.commentDB.update({ _id: id }, {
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
        this.freezcomment = async (req, res) => {
            const { id } = req.params;
            const comment = await this.commentDB.findCommentWithId(id);
            if (!comment) {
                throw new error_1.conflict("comment not found");
            }
            if (comment.UserId !== req.user?.id) {
                throw new error_1.conflict("you are not authorized");
            }
            await this.commentDB.updateOne({ _id: id }, { freez: true });
            res.status(200).json({ message: "comment freezed successfully", comment: comment });
        };
        this.updatecomment = async (req, res) => {
            const { id } = req.params;
            const content = req.body;
            if (!content) {
                throw new error_1.forbaddiendata("not data to update");
            }
            const comment = await this.commentDB.findone({ _id: id });
            if (!comment) {
                throw new error_1.notfound("no comment here");
            }
            if (comment.UserId != req.user?.id) {
                throw new error_1.conflict("you are not owner");
            }
            await this.commentDB.updateOne({ _id: id }, content);
            res.status(200).json({ massage: "update comment success", success: true, comment: comment });
        };
        this.getcomment = async (req, res) => {
            const { id } = req.params;
            const comment = await this.commentDB.findone({ _id: id }, {}, { populate: [{ path: "UserId", select: 'fname lname' }, { path: "idpost" }] });
            res.status(200).json({ message: "done", comment: comment });
        };
    }
}
exports.default = new CommentClass();
