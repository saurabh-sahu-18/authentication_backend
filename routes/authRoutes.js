const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const User = require("../models/user.js");
const jwt = require("jsonwebtoken");

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await User.findOne({ email });
    if (user) {
      res.status(400).json({ message: "user already exist with this email" });
    }

    //hash password
    const hashPassword = await bcrypt.hash(password, 10);

    //create user
    const newUser = await User.create({
      name,
      email,
      password: hashPassword,
    });
    res.status(201).json({ message: "user registered successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "error in register", error });
  }
});

router.post("/login", async(req, res) => {
  try {
    const { email, password } = req.body;
    
    //email check user exist
    const user = await User.findOne({email});
    if(!user){
        return res.status(400).json({message: "User not registered"});
    }
    
    //compare pasword
    const isMatch = await bcrypt.compare(password, user.password);

    if(!isMatch) {
        return res.status(400).json({message: "invalid credentials"});
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.status(200).json({ message: "User logged in successfully", token });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "error in login route" });
  }
});

module.exports = router;