const mongoose = require('mongoose');

let userSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Please enter the name"],
        minlength:[3,"Name must be atleast of 3 characters"]
    },
    age:{
        type:Number,
        required:[true,"Please enter the age"],
        min:[18,"Age must be atleast 18"],
        max:[60,"Please enter valid age"]
    },
    email:{
        type:String,
        required:[true,"Please enter the email"],
        unique:[true,"Email already exist"]
    },
    password:{
        type:String,
        minlength:[8,"Password must contains atleast 8 characters"],
        required:[true,"Please enter the password"]
    },
    role:{
        type:String,
        required:[true,"Please enter the role"],
        enum:["user","admin"]
    }
},{timestamps:true})

let userModel = mongoose.model("users",userSchema);

module.exports = userModel;