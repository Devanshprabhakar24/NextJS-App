import mongoose from "mongoose"
import { verify } from "node:crypto";

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        requrired:[true,"Please provide a username"],
        unique:true
    },
    email:{
        type:String,
        requrired:[true,"Please provide an email"],
        unique:true
    },
    password:{
        type:password,
        requrired:[true,"Please provide a password"],
    },
    
    isVerified:{
            type:Boolean,
            default:false
    },
    isAdmin:{
        type:Boolean,
        default:false
    },
    forgotPasswordToken:String,
    forgotPasswordTokenExpiry:Date,
    verifyToken:String,
    verifyTokenExpiry:Date
})

const User=mongoose.models.User || mongoose.model("User",userSchema)


export default User;