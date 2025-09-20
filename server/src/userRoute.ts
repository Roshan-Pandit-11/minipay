import { Router } from "express"; 
import z from "zod";
import bcrypt from "bcrypt" ;
import jwt from "jsonwebtoken"
import { bankModel, userModel } from "./db";
import { Authentication } from "./auth";
export const UserRouter = Router() ;

UserRouter.post("/signup" , async (req , res) => {
  const {firstname , lastname , email , password} = req.body ;

  const inputvalidate = z.object({
    firstname : z.string().min(3).max(15) ,
    lastname : z.string().min(3).max(15) ,
    email : z.string().email() ,
    password : z.string().min(6).max(20) 
  })

  const finalCheck = inputvalidate.safeParse(req.body) ; 
  if (finalCheck.error){
    return res.json({
      error : finalCheck.error.issues
    })
  }

  if (finalCheck.success){
    const response = await userModel.findOne({
      email : email
    })
    if (response){
      return res.json({
        error : "Email already exist"
      })
    }
    const hashedpassword = bcrypt.hashSync(password , 5) ;
    try{
      await userModel.create({
      firstname : firstname ,
      lastname : lastname ,
      email : email ,
      password : hashedpassword
    })
    await bankModel.create({
      userid : email ,
      balance : Math.ceil(Math.random() * 100000) 
    })
    res.status(200).json({
      message : "User Created Successfully"
    })
    }catch(e){
      res.json({
        error : e
      })
    }
  }
})

UserRouter.post("/signin" , async (req , res) => {

  const {email , password} = req.body ;
  const response = await userModel.findOne({
    email : email
  }) ;

  if (!response || response == null || response == undefined){
    return res.json({
      error : "Email Not Found"
    })
  }

  //@ts-ignore
  const verifypassword = bcrypt.compareSync(password , response?.password) ;
  if (verifypassword){
    const JWT_SECRET = process.env.JWT_SECRET as string ;
    const token = jwt.sign(email , JWT_SECRET) ;
    res.status(200).json({
      message : "You are loged in" ,
      token : token
    })
  }
  else {
    res.json({
      error : "Incorrect Password" 
    })
  }
})

UserRouter.get("/me" , Authentication , async (req , res) => {
  //@ts-ignore
  const email = req.email ;
  const user = await userModel.findOne({
    email : email
  }).select("-password").exec() ;

  const balance = await bankModel.findOne({
    userid : email
  } , {userid : 0})
  res.json({
    response : {user , balance}
  })
})

UserRouter.get("/bulk" , Authentication , async (req , res) => {
  //@ts-ignore
  const email = req.email ;
  const filter = req.query.filter || "" ;
  const regex = new RegExp(".*" + filter + ".*", "i");
    const data = await userModel.find({
      $or:[
        {firstname : regex} , 
        {lastname : regex}
      ] ,
    })
    const response = data.filter((user) => user.email != email) ;
    res.json({
      users : response.map((user) => ({
        firstname : user.firstname ,
        lastname : user.lastname ,
        email : user.email ,
        id : user._id
      }))
    })
})

UserRouter.get("/moneysend" , Authentication , async (req , res) => {
  const email = req.query.to ;
  const user = await userModel.findOne({
    email : email
  }).select("-password").exec() ;

  res.json({
    response : user
  })
})
