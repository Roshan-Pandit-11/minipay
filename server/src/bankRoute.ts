import { Router } from "express";
import { Authentication } from "./auth";
import { bankModel, userModel } from "./db";
import mongoose from "mongoose";
export const BankRouter = Router() ;

  
BankRouter.post("/moneytransfer" , Authentication , async (req , res) => {
  //@ts-ignore
  const email = req.email ;
  const {to , amount} = req.body ;
  console.log(email) ;
  console.log(to) ;
  console.log(amount) ;
  const session = await mongoose.startSession()

  session.startTransaction() 
  const userIdcheck = await userModel.findOne({
    email : to
  }).session(session) ;
  if (!userIdcheck){
    return res.json({
      error : "User Not Found"
    })
  }
  const balancecheck = await bankModel.findOne({
    userid : email
  }).session(session) ;
  //@ts-ignore
  if ( !balancecheck || balancecheck?.balance < amount){
    return res.json({
      message : "Insufficient balance"
    })
  }
  else {
    await bankModel.findOneAndUpdate({
      userid : to
    } , {
      $inc : {balance : amount}
    }).session(session) ;
    await bankModel.findOneAndUpdate({
      userid : email
    } , {
      $inc : {balance : -amount}
    }).session(session) ;
    res.json({
    message : "Transaction Successfull"
  })
  }

  session.commitTransaction() ;
  


})
