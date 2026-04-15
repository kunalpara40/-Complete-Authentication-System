import mongoose from "mongoose";
import { refreshToken } from "../controllers/auth_controller.js";



const sessionschema = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"users",
        required: [ true,"User is required" ]
    },
    refreshTokenHash:{
        type:String,
        required: [true, "refresh token hash is required"]
    },
    ip:{
        type:String,
        required: [true, "Ip address is required"]
    },
    userAgent:{
        type:String,
        required: [true, "User Agent is required"]
    },
    revoked:{
        type: Boolean,
        default: false
    },

},{
    timestamps: true
})

const sesssionModel = mongoose.model("sessions", sessionschema)


export default sesssionModel