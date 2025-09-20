import { model, Schema  } from "mongoose";

const userSchema = new Schema ({
  firstname : {type : String , require : true} ,
  lastname : {type : String , require : true} ,
  email : {type : String , require : true , unique : true} ,
  password : {type : String , require : true}
})

const bankSchema = new Schema ({
  userid : {type : String , require : true , ref : "user"} ,
  balance : { type : Number , require : true} 
})

export const bankModel = model("bank" , bankSchema) ;
export const userModel = model("user" , userSchema) ;