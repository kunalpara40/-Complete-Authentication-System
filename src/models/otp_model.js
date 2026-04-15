import mongoose from "mongoose";


const otpSchema = new mongoose.Schema({
    email:{
        type:String,
        required:[true,"Email is required"]
    },
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"users",
        required:[true,"user is required"]
    },
    otpHash:{
        type:String,
        required:[true,"OTP hash is required"]
    },
    expiresAt:{

    }
},{
    timestamps:true
})

const  otpModel =mongoose.model("otps",otpSchema);
export default otpModel;