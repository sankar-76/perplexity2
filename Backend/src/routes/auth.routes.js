import { Router } from "express";
import { register, verifyEmail, login, getMe } from "../controllers/auth.controller.js";
import { registerValidater, loginValidater } from "../validation/auth.validator.js";
import { authUser } from "../middleware/auth.middleware.js";

const authRouter = Router();

/***
 * @route PORT/api/auth/register
 * @desc Register a new user
 * @acess public 
 * @body {username, email, password}
*/

authRouter.post("/register", registerValidater, register);


/**
 * 
 * jab user link click karega uske baad jake voh login page pe jayega then the db value trure hoga {verification}
 * 
 * @route GET/api/auth/verify-email
 * @test Verify user's email address 
 * @acess Public 
 * @query {Token}
 */
authRouter.post("/login", loginValidater, login)

   
/**
 * @route GET/api/auth/get-me
 * @desc Get current logged in user's details
 * @access Private
 * 
 */
authRouter.get('/get-me',authUser, getMe)



authRouter.get('/verify-email',verifyEmail )

export default authRouter;