const userModel = require("../models/user");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { signupSchema, signinSchema } = require("../validators/userValidator")
const JWTSECRET = "jwtsecret";

async function signup(req, res) {
    try {
        const parsed = signupSchema.safeParse(req.body);

        if(!parsed.success) return res.status(400).json({message: "invalid input", error: parsed.error.issues});

        const { name, email, password } = parsed.data;

        const existingUser = await userModel.findOne({ email });
        if(existingUser) return res.status(400).json({message: "user alrady exists"});

        const hashedPassword = await bcrypt.hash(password, 5);

        const user = await userMOdel.create({
            name,
            email,
            password: hashedPassword
        });
        res.status(201).json({message: "signedup successfully"});
    } catch(err) {
        res.status(500).json({message: "error while signing up", error: err.message})
    }
}

async function signin(req, res) {
    try {
        const parsed = signinSchema.safeParse(req.body);

        if(!parsed.success) return res.status(400).json({message: "invalid input", error: parsed.error.issues});
        
        const { email, password } = parsed.data;

        const user = await userModel.findOne({ email });
        if(!user) return res.status(400).json({message: "user does not exist"});

        const isMatching = await bcrypt.compare(password, user.password);
        if(!isMatching) return res.status(400).json({message: "incorrect password"});

        const token = jwt.sign({ id: user._id}, JWTSECRET);
        res.json(token);
    } catch(err){
        res.status(500).json({message: "error while signing in", error: err.message});
    }
}

module.exports = { signup, signin };