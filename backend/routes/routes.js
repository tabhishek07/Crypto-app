const express = require('express');
const router = express.Router();

const users = require("../models/user");
const bcrypt = require("bcrypt");

// Login route
router.post("/login", async (req, res) => {
    const isEmailThere = await users.findOne({ email: req.body.email });

    if (isEmailThere === null) {
        return res.status(404).json({
            status: false,
            message: "User not found, please sign up",
        });
    } else {
        const checkPassword = bcrypt.compareSync(
            req.body.password,  
            isEmailThere.password
        );

        if (checkPassword) {
            return res.status(200).json({
                status: true,
                message: "User logged in successfully"
            });
        } else {
            return res.status(401).json({
                status: false,
                message: "Incorrect Password"
            });
        }
    } 
});

// Create user route
router.post("/createuser", async (req, res) => {
    const isUserPresent = await users.findOne({ email: req.body.email });

    if (isUserPresent !== null) {
        return res.status(409).json({ status: false, message: "User already present!" });
    } else {
        const salt = bcrypt.genSaltSync(10);
        const hash = bcrypt.hashSync(req.body.password, salt);
        const creatingUser = await users.create({
            name: req.body.name,
            email: req.body.email,
            password: hash, 
        });

        return res.status(201).json({
            status: true,
            message: "User created successfully",
        });
    }
});

module.exports = router;
