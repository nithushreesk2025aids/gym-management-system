
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

const loginUser = async(req,res)=>{
    try{
        const {email, password} = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const validpassword = await bcrypt.compare(
            password, user.password
        );

        if(!validpassword){
            return res.status(400).json({
                success:false,
                message:"Password Incorrect"
            });
        }

        const token = jwt.sign({
            id: user._id,
            role: user.role
        },
        process.env.JWT_SECRET,{
            expiresIn: process.env.JWT_EXPIRES
        });

        res.status(200).json({
            success:true,
            message:"Login Successfull",
            token:token,
            user:({
                id:user._id,
                email:user.email
            })
        });

    }catch(error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Login failed"
        });
    }
}

const registerUser = async(req, res) => {
    try {
        const {email, password} = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and Password required"
            });
        }

        const hasedpassword = await bcrypt.hash(password, 10);

        const existinguser = await User.findOne({email});

        if(existinguser){
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        const data = new User({
            email,
            password: hasedpassword
        });

        await data.save();

        res.status(200).json({
            success: true,
            message: "Registration successful"
        });

    }catch(error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Registration failed"
        })
    }
}
const getusers = async(req,res,next) => {
    try {
        const users = await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"data fetched",
            data:users
        })
    }catch(error){
        next(error)
    }
}

module.exports = {registerUser, loginUser,getusers}
