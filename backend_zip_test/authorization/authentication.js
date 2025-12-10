const User = require('../models/userModel')
const bcrypt = require("bcrypt")
const jwt = require('jsonwebtoken')
const express = require("express")

const router = express.Router()


router.post("/login", async (req, res) => {

    try {
        const { username, password } = req.body;

        const isValidUser = await User.findOne({ username });


        if (!isValidUser) {
            return res.status(400).json({ message: "invalid username" })
        }

        const isMatch = await bcrypt.compare(password, isValidUser.password)

        if (!isMatch) {
            return res.status(400).json({ message: "invalid password" })
        }


        console.log(isValidUser, 'valid')


        const token = jwt.sign(
            {
                userId: isValidUser._id,
                username: isValidUser.username
            },

            process.env.SECRET_KEY,

            {
                expiresIn: '1h'
            }

        )

        // if u send anything to frontend then only it will stop connection

        res.status(200).json({
            token: token,
            message: "user is verified"
        })

    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }

})

router.post("/register", async (req, res) => {

    try {
        const { username, password } = req.body;

        console.log(req.body,'user')

        const saltRounds = 10;

        const hashPassword = await bcrypt.hash(password,10)

        const newUser = new User({ username, password: hashPassword });

        // const newUser = new User({username,password});

        const databaseUser = await newUser.save();

        // if u send anything to frontend then only it will stop connection

        res.json(databaseUser);
    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }

})

module.exports = router;
