const router = require("express").Router();
const User = require("../models/user")
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const {authenticateToken} = require("./userAuth");

//SignUp Route
router.post("/signup", async(req, res) => {
    try {
        const {username, email, password, address} = req.body;

        //Check username length as more than 4
        if(username.length < 4){
            return res.status(400).json({message: "Username must be at least 4 characters long"});
        }

        //Check the user already exists
        const existingUser = await User.findOne({ username: username });
        if(existingUser){
            return res.status(400).json({message: "Username already exists"});
        }

        //Check the email already exists
        const existingEmail = await User.findOne({ email: email });
        if(existingEmail){
            return res.status(400).json({message: "Email already exists"});
        }

        //Check length of password
        if(password.length < 6){
            return res.status(400).json({message: "Password must be at least 6 characters long"});
        }

        //Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        //Create a new user
        const newUser = new User({
            username: username,
            email: email,
            password: hashedPassword,
            address: address
        });
        await newUser.save();
        return res.status(201).json({message: "Sign-Up successful"});

    } catch (error) {
        res.status(500).json({message: "Internal Server Error"});
    }
});

//SignIn Route
router.post("/signin", async(req, res) => {
    try {
        const {username, password} = req.body;

        const existingUser = await User.findOne({ username });
        if (!existingUser) {
            return res.status(400).json({message: "Invalid credentials"});
        }

        await bcrypt.compare(password, existingUser.password, (err, data) => {
        if (data) {
            const authClaims = {username: existingUser.username, role: existingUser.role};
            const token = jwt.sign({authClaims}, "bookStore123", { expiresIn: "30d" });
           return res.status(200).json({ id: existingUser._id, role: existingUser.role, token: token });
        }
        else{
             return res.status(400).json({message: "Invalid credentials"});
        }
        });
        
    } catch (error) {
        res.status(500).json({message: "Internal Server Error"});
    }
});

//get user details
router.get("/get-user-info", authenticateToken, async(req,res) => {
    try {
        const {id} = req.headers;
        const data = await User.findById(id).select("-password -__v");
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({message: "Internal Server Error"});
    }
});

//update address
router.put("/update-address", authenticateToken, async(req,res) => {
    try {
        const {id} = req.headers;
        const {address} = req.body;
        await User.findByIdAndUpdate(id, {address: address});
        res.status(200).json({message: "Address updated successfully"});
    } catch (error) {
        res.status(500).json({message: "Internal Server Error"});
    }
});

module.exports = router;