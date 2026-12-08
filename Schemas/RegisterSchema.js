const mongoose = require('mongoose');

let registerSchema = mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        required:[true,"Please enter the userID"],
        ref:"users"
    },
    eventId:{
        type:mongoose.Schema.Types.ObjectId,
        required:[true,"Please enter the eventID"],
        ref:"events"
    },
    registrationStatus:{
        type:String,
        required:[true,"Please enter the registration Status"],
        enum:["registered","cancelled"]
    },
   registeredAt:{
        type:String,
        default:new Date().toLocaleDateString()
    },
    paymentStatus:{
        type:String,
        enum:["pending","paid","not-required"]
    },
    paymentAmount:{
        type:Number,
        min:[0,"Please enter the valid amount"]
    }
})

let registerModel = mongoose.model("register",registerSchema);

module.exports=registerModel;