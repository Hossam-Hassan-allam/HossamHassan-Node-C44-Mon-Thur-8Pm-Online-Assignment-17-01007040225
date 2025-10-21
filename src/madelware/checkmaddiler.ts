import { Request, Response, NextFunction } from "express";
import userRepostory from "../DB/model/user/repostory.user";
import { conflict } from "../utils/error";
import { IUser, payload } from "../utils/common/interface";
import { checktokens } from "../utils/token";

export const checktoken = ()=>{
  return async (req: Request, res: Response, next: NextFunction) => {
  
    const token = req.headers.authorization

    if (!token) {
      throw new conflict("not found token");
    }
    const decoded = checktokens(token);

    if (!decoded || !decoded._id) {
      throw new conflict("invalid token");
    }

    const userrepo = new userRepostory();
  const user = await userrepo.findone(
  { _id: decoded._id },
  {},
  {
    populate: {
      path: "friends",
      select: "fullName fname lname"
    }
  }
)
    if (!user) {
      throw new conflict("user not found");
    }
    req.user = user as IUser;
    next();

};

}