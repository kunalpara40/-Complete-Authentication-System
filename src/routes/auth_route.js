import { Router } from "express";
import * as authController from "../controllers/auth_controller.js"

const authRouter = Router()

//register 
authRouter.post("/register",authController.register)

//login
authRouter.post("/login",authController.login)



// get/api/auth/get-me
authRouter.post("/get-me", authController.getUser);

// get/api/auth/refreshToken
authRouter.get("/refresh-token", authController.refreshToken);
//logout
authRouter.get("/logout", authController.logout);

//logout from all users ......
authRouter.get("/logout-all",authController.logoutAll)


//get verify email
authRouter.get("/verify-email",authController.verifyEmail)


export default authRouter;