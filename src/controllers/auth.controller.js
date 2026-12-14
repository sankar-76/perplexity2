import userModel from "../models/user.model.js"
import jwt from "jsonwebtoken"
import { sendEmail } from "../services/mail.services.js";


export async function register(req,res) {
   const { username, email, password} = req.body;
   const isUserAlreadyExists = await userModel.findOne({
      $or : [{email}, {username}]
   })
   if (isUserAlreadyExists) {
      return res.status(400).json({
         message: "User with this email or username already exists",
         sucess: false,
         err: "User already exists"
      }
   )
      
   }
   const user = await userModel.create({username, email,password})
   
   const emailVerificationToken = jwt.sign({
      email: user.email,
   },process.env.JWT_SECRET, 
)

   await sendEmail({
      to:email,
      subject: "Welcome to perplexity",
      html : `<p>Hi ${username}, </p>
      <p> Thnakyou for registering at <strong>perplexity </strong>, We're excited to have you on bord!</p>
      <p> Please verify your email address by clicking the link </p>
      <a href="http://localhost:3000/api/auth/verify-email?token=${emailVerificationToken}" > Verify Email </a>
       <p> Best regards, <br> The perplexity Team </p> `
   })
   res.status(201).json({
      message: "User registered sucessfully",
      sucess :true,
      user :{
         id: user._id,
         username: user.username,
         email: user.email

      }
   })

}
// export async function verifyEmail(req,res) {
// //    const {token} = req.body; 

// //    const decoded = jwt.verify(token, process.env.JWT_SECRET);

// //    const user = await userModel.findOne({email: decoded.email})
// //    if (!user) {
// //       return res.status(400).json({
// //          message: "Invalid token",
// //          sucess: false,
// //          err:" User not found"
// //       })
// //    }
// //    user.verified = true
   
// //    await user.save();

// //  const html = 
   
// //    `
// //    <h1> Email Verified Successfully </h1>
// //    <p> Your email has been verified , You can log in to your account, </p>
// //    <a href="http://localhost:3000/login"> Go to Login </a>
// //    `
// //    res.send(html);

// }


export async function verifyEmail(req, res) {
   try {
      const { token } = req.query;

      if (!token) {
         return res.status(400).json({
            message: "Verification token is missing",
            success: false
         });
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const user = await userModel.findOne({
         email: decoded.email
      });

      if (!user) {
         return res.status(400).json({
            message: "Invalid token",
            success: false
         });
      }

      user.verified = true;
      await user.save();

      res.send(`
         <h1>Email Verified Successfully</h1>
         <p>You can now log in to your account.</p>
         <a href="http://localhost:3000/login">Go to Login</a>
      `);

   } catch (error) {
      console.error("Email verification error:", error);

      return res.status(400).json({
         message: "Invalid or expired verification token",
         success: false
      });
   }
}
