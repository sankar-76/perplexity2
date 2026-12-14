import { Router } from "express";
import { register, verifyEmail } from "../controllers/auth.controller.js";
import { registerValidater } from "../validation/auth.validator.js";


const authRouter = Router();

/***
 * @route PORT/api/auth/register
 * @desc Register a new user
 * @acess public 
 * @body {username, email, password}
*/


authRouter.post("/register", registerValidater, register);

authRouter.get('/verify-email',verifyEmail )

export default authRouter;