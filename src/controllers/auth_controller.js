import usermodel from "../models/user_model.js"
import crypto from "crypto"
import jwt from "jsonwebtoken"
import config from "../config/config.js"
import sesssionModel from "../models/session_models.js"
import  {sendEmail} from "../services/email_service.js";
import { generateOtp,getOtpHtml } from "../utils/utils.js"
import otpModel from "../models/otp_model.js"
import { send } from "process"

export async function register(req,res){
    

    const {username,email,password}=req.body

    const isalreadyRegistered = await usermodel.findOne({
        $or:[
            {username},
            {email}
        ]
    })
    if(isalreadyRegistered){
        return res.status(409).json({
            message: "username or email is already exist❗"
        })
    }

    const hashedPassword = crypto.createHash("sha256").update(password)
    .digest("hex");

   // new user...
    const user=await usermodel.create({
        username,
        email,
        password: hashedPassword
    })
    

    const otp= generateOtp();
    const html=getOtpHtml(otp);

    const otpHash = crypto.createHash("sha256").update(otp).digest("hex");
    await otpModel.create({
        email,
        user: user._id,
        otpHash
    })

    await sendEmail(email,"OTP Verification", `Your OTP Code is ${otp}`,html)

    



//     const refreshtoken =jwt.sign({
//         id: user._id
//     },config.JWT_SECRET,
//     {
//         expiresIn: "7d"
//     }
// )



// for logout  session

// const refreshTokenHash = crypto.createHash("sha256").update(refreshtoken).digest("hex")
// const session = await sesssionModel.create({
//       user: user._id,
//       refreshTokenHash,
//       ip:req.ip,
//       userAgent:req.headers["user-agent"]
// })




//     const accesstoken =jwt.sign({
//         id: user._id,
//         sessionId: session._id
//     },config.JWT_SECRET,
//     {
//         expiresIn: "15m"
//     }
// )



// res.cookie("refreshToken",refreshtoken,{
//     httpOnly:true,
//     secure:false,
//     sameSite:"strict",
//     maxAge: 7*24*60*60*1000//7 days
// })

res.status(201)
.json({
    message:"user register succesfully",
    user:{
        username: user.username,
        email: user.email,
        verified: user.verified
    },
    
})

}

export async function login(req,res) {
    const {email,password} = req.body;

    const user =await usermodel.findOne({email})
    if(!user){
      return  res.status(401).json({
            message:"Invalid email or password"
        })
    }
    if(!user.verified){
        return res.status(401).json({
            message:"Email not verified"
        })
    }

    const hashedPassword =crypto.createHash("sha256").update(password).digest("hex");
    const  isPasswordValid=hashedPassword==user.password;
    if(!isPasswordValid){
        return res.status(401).json({
            message:"Invalid email or password"
        })
    }

    const refreshToken =jwt.sign({
        id:user._id
    },config.JWT_SECRET,
{
    expiresIn:"7d"
})
const refreshTokenHash =crypto.createHash("sha256").update(refreshToken).digest("hex");

const session = await sesssionModel.create({
      user: user._id,
      refreshTokenHash,
      ip:req.ip,
      userAgent:req.headers["user-agent"]
})


  const accesstoken =jwt.sign({
        id: user._id,
        sessionId: session._id
    },config.JWT_SECRET,
    {
        expiresIn: "15m"
    }
)


res.cookie("refreshToken",refreshToken,{
    httpOnly:true,
    secure:false,
    sameSite:"strict",
    maxAge: 7*24*60*60*1000//7 days
})

res.status(201)
.json({
    message:"Logged in Successfully",
    user:{
        username: user.username,
        email: user.email,
    },
    accesstoken,
})
    
}



// api/auth/get-me..
export async function getUser(req,res){
// token header me aata hiiiii

   const token= req.headers.authorization?.split(" ")[ 1 ];

   if(!token){
    return res.status(401)
    .json({
       message:"Token not found X"
    })
   }

   const decoded= jwt.verify(token, config.JWT_SECRET)

   const user= await usermodel.findById(decoded.id)
   res.status(200).json({
    message:"user fetched✅ ",
    user:{
        username:user.username,
        email:user.email
    }
   })
    
                             
}





export async function refreshToken(req,res){
    const token=req.cookies.refreshToken;

    if(!token){
        return res.status(401).json({
            message:"refresh token not found"
        })
    }


    const decoded =jwt.verify(token,config.JWT_SECRET)


    const refreshTokenHash =crypto.createHash("sha256").update(token).digest("hex");
    const session = await sesssionModel.findOne({
        refreshTokenHash,
        revoked:false
    })

    if(!session){
        return res.status(401).json({
            message:"Invalid refresh token"
        })
    }

    const accessToken =jwt.sign({
        id:  decoded.id
    }, config.JWT_SECRET,
    {
        expiresIn:"15m"
    }
)





//for security  reasons we generate new refresh tokens
    const newRefreshToken =jwt.sign({
        id:  decoded.id
    }, config.JWT_SECRET,
    {
        expiresIn:"7d"
    }
)

const newRefreshTokenHash =crypto.createHash("sha256").update(newRefreshToken).digest("hex");
session.refreshTokenHash =newRefreshTokenHash
await session.save()


   // refresdh token sets in cookies....\\
res.cookie("refreshToken",newRefreshToken,{
    httpOnly:true,
    secure:false,
    sameSite:"strict",
    maxAge: 7*24*60*60*1000//7 days
})


res.status(200).json({
    message: "accesstoken refresh succesfully ",
    accessToken
})

}


export async function logout(req,res) {
    const refreshToken = req.cookies.refreshToken;
    if(!refreshToken){
      return  res.status(400).json({
            message:"refresh token not found"
        })
    }
    const refreshTokenHash =crypto.createHash("sha256").update(refreshToken).digest("hex");

    const session = await sesssionModel.findOne({
        refreshTokenHash,
        revoked: false
    })

    if(!session){
        return res.status(400).json({
            message: " Invalid refresh token"
        })
    }

    session.revoked=true;
    await session.save();

    res.clearCookie("refreshToken")

    res.status(200).json({
        message:"Logged out succesfully"
    })

}



export async function logoutAll(req,res){
       
    const  refreshToken =req.cookies.refreshToken;

     if(!refreshToken){
      return  res.status(400).json({
            message:"refresh token not found"
        })
    }
     
    const decoded =jwt.verify(refreshToken,config.JWT_SECRET)
    await sesssionModel.updateMany({
        user: decoded.id,
        revoked:false
    },{
        revoked:true
    })
    res.clearCookie("refreshToken")
    res.status(200).json({
        message:"Logged out from all devices Successfully!"
       
    })

}


export async function verifyEmail(req,res) {
    const {otp,email}= req.body;

     const otpHash = crypto.createHash("sha256").update(otp).digest("hex");

     const otpDoc = await otpModel.findOne({
        email,
        otpHash
     })

     if(!otpDoc){
        return res.status(400).json({
            message:"Invalid OTP"
        })
     }

     const user =await usermodel.findByIdAndUpdate(otpDoc.user,{
        verified:true,
        new: true 
     })

     await otpModel.deleteMany({
        user:otpDoc.user
     })
     return res.status(200).json({
        message:"Email verified successfully!",
        user:{
            username:user.username,
            email:user.email,
            verified:user.verified
        }
     })
}