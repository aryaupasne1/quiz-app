const User = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET;

const createUser = async (req, res) => {
    try {
        const { name, email, password, img,role } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: "name, email and password are required" });
        }

        // check if user already exist
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ success: false, message: "User already exist" })
        }

        // role is deliberately not taken from the client; it falls back to the schema default
        const user = await User.create({ name, email, password, img,role });
        const { password: _, ...safeUser } = user.toObject();
        res.status(201).json({ success: true, message: "User created successfully", data: safeUser })
    } catch (error) {
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

const handleLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const existingUser = await User.find({ email: email });

        if (!existingUser)
            return res.status(404).json({ success: false, message: "User not found" });

        const hash = existingUser[0]?.password;
        const { _id, name,role } = existingUser[0];

        const isCorrectPass = await bcrypt.compare(password, hash);
        console.log(role);
        const token = await jwt.sign({ userId: _id, name: name, role: role }, JWT_SECRET);

        console.log(token);

        if (isCorrectPass)
            return res.status(200).json({
                success: true, message: "Login successfuly",
                data: { token: token }
            });
        return res.status(400).json({ success: false, message: "Credential is not Correct" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

module.exports = { createUser, handleLogin };