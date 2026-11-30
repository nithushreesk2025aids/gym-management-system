const User = require("../models/user");
const registerUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and Password required"
            });
        }
        const existinguser = await User.findOne({ email });
        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }
        const data = new User({
            email,
            password
        });
        await data.save();
        res.status(201).json({
            success: true,
            message: "Registration successful"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Registration failed"
        });
    }
};
module.exports = { registerUser };
