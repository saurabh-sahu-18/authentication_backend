const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type:String,
    },
    email:{
        type:String,
        match: [
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            "Please enter a valid email"
        ],
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true
    },
});

module.exports = mongoose.model("User", userSchema);