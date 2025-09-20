import express from "express"; 
import {UserRouter} from "./userRoute"
import mongoose from "mongoose";
import cors from "cors" ;
import { BankRouter } from "./bankRoute";
require('dotenv').config()
const app = express() ;

let corsOptions = {
  "origin": "http://localhost:5173",
  "methods": "GET,HEAD,PUT,PATCH,POST,DELETE",
  "preflightContinue": false,
  "optionsSuccessStatus": 204
}

app.use(express.json()) ;
app.use(cors(corsOptions)) ;

app.use("/user" , UserRouter) ;
app.use("/account" , BankRouter)

function main () {
const PORT = 3001 ;
const MONGO_URL = process.env.MONGO_URL as string ;
  app.listen(PORT , async () => {
    await mongoose.connect(MONGO_URL) ;
    console.log(`http://localhost:${PORT}`) ;
  })
}
main() ;