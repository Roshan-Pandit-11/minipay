import { NextFunction , Request , Response} from "express";
import  jwt  from "jsonwebtoken";

export function Authentication (req : Request , res : Response , next : NextFunction) {
  const token  = req.headers.authorization ;
  if (!token){
    return res.json({
      error : "UnAuthorized"
    })
  }
  if (token){
    const JWT_SECRET = process.env.JWT_SECRET as string ;
    const verifytoken = jwt.verify(token , JWT_SECRET) as string ;
    //@ts-ignore
    req.email = verifytoken ;
    next() ;
  }
}