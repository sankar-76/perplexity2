import userModel from "../models/user.model.js"
import jwt from "jsonwebtoken"
import { sendEmail } from "../services/mail.services.js";


/**
 * 
 * @dec Register a new user
 * @route POST/api/auth/register
 * @access public
 * @body {Username, emailm password}
 */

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

/**
 * @dec Get current logged in user's details
 * @route GET /api/auth/get-me
 * @access Private
 */

   export async function getMe(req, res)  {
      const userId = req.user.id; 

      const user = await userModel.findById(userId).select("password")
      if (!user) {
         return res.status(404).json({
            message: "User not found",
            sucess: false, 
            err: "User not found"
         })
      }
      res.status(200).json({
         message:  "User details fetched sucessfully",
         success:true,
         user
   })
   } 

/**
 * @desc Login user and return JWT token 
 * @route POST/api/auth/login
 * @access PUblic 
 * @body {email, password}
 */

export async function login(req, res) {
   const {email, password} = req.body;

   const user = await userModel.findOne({email})

   if (!user) {
      return res.status(400).json({
         message: "Invalid email or password",
         success: false,
         err: "User not found"
      })
   }

   const isPasswordMatch = await user.comparePassword(password)

   if (!isPasswordMatch) {
      return res.status(400).json({
         message: "Invalid Password",
         success:false,
         err : "Incorrect Password"
      })
      }

      if (!user.verify) {
         return res.status(400).json({
            message: "Please verify your email before logging in",
            success: false,
            err: "Email not verified"
         })
      }

      const token = jwt.sign({
         id: user._id,
         username: user.username,
      }, process.env.JWT_SECRET, { expiresIn: '7d'}
   )

   res.cookie("token", token)

   res.status(200).json(
      {
      message: "Login successful",
      sucess: true,

      user :{
       id: user._id ,
       username: user.username,
       email: user.email
      }
   }
)

}


/**
 *@desc Verify uer's email address
 @route GET/api/auth/verify-email
 @access public 
 @query {token} 
 */

// export async function verifyEmail(req,res) {

   
//    try {
//       const {token} = req.body; 
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);
  

//    const user = await userModel.findOne({email: decoded.email})
//    if (!user) {
//       return res.status(400).json({
//          message: "Invalid token",
//          sucess: false,
//          err:" User not found"
//       })
//    }
//    user.verified = true
   
//    await user.save();

//  const html = 
   
//    `
//    <h1> Email Verified Successfully </h1>
//    <p> Your email has been verified , You can log in to your account, </p>
//    <a href="http://localhost:3000/login"> Go to Login </a>
//    `
//    return  res.send(html); 
   
//    } 
   
//    catch(err) {
//       return res.status(400).json({
//          message: "Invalid or expired token",
//          success: false,
//          err: err.message
//       })
//    }

// }


// export async function verifyEmail(req, res) {
  
//    const {token} = req.body;

  
//    try {
//       const { token } = req.query;

//       if (!token) {
//          return res.status(400).json({
//             message: "Verification token is missing",
//             success: false
//          });
//       }

//       const decoded = jwt.verify(token, process.env.JWT_SECRET);

//       const user = await userModel.findOne({
//          email: decoded.email
//       });

//       if (!user) {
//          return res.status(400).json({
//             message: "Invalid token",
//             success: false
//          });
//       }

//       user.verified = true;
//       await user.save();

//       res.send(`
//          <h1>Email Verified Successfully</h1>
//          <p>You can now log in to your account.</p>
//          <a href="http://localhost:3000/login">Go to Login</a>
//       `);

//    } catch (error) {
//       console.error("Email verification error:", error);

//       return res.status(400).json({
//          message: "Invalid or expired verification token",
//          success: false
//       });
//    }
// }
export async function verifyEmail(req, res) {
   try {
      // Get token from URL query parameters
      const { token } = req.query;

      if (!token) {
         return res.status(400).json({
            success: false,
            message: "Verification token is missing"
         });
      }

      // Verify JWT
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find user using decoded email
      const user = await userModel.findOne({
         email: decoded.email
      });

      if (!user) {
         return res.status(400).json({
            success: false,
            message: "User not found"
         });
      }

      // Update verification status
      user.verify = true;

      await user.save();

      return res.send(`
         <h1>Email Verified Successfully!</h1>
         <p>Your email has been verified.</p>
         <a href="http://localhost:3000/login">Go to Login</a>
      `);

   } catch (error) {
      console.error("Email verification error:", error);

      return res.status(400).json({
         success: false,
         message: "Invalid or expired verification token"
      });
   }
}