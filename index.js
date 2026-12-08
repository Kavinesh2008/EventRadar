const express = require("express");
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('./Schemas/UserSchema');
const eventModel = require('./Schemas/EventSchema');
const registerModel = require('./Schemas/RegisterSchema');
const limiter = require('express-rate-limit')
const helmet = require('helmet');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(helmet());

const limit = limiter.rateLimit({
    windowMs:5*60*1000,
    limit:5,
    message:"Too many requests, Please try after 5 minutes"
})

app.use('/login',limit);
app.use('/register',limit);

function middleWare(req,res,next){
    let auth = req.headers.authorization;
    if(!auth){
        res.status(401).send({"message":"Unathorized user"});
    }
    else{
        let token = auth.split(" ")[1];
        if(!token){
            res.status(401).send({"message":"Unathorized user"});
        }else{
            jwt.verify(token,process.env.secret_key,(err,success)=>{
                if(success){
                    next();
                }else{
                    res.status(401).send({"message":"Token not found"});
                }
            })
        }
    }
}

app.post('/register',(req,res)=>{
    let userData = req.body;
    try{
        bcrypt.hash(userData.password,10,async(err,hashedPassword)=>{
            if(!err){
                userData.password=hashedPassword;
                let data = await userModel.create(userData);
                res.status(201).send({"message":"User registered successfully"});
            }
        })
    }catch(err){
        console.log(err);
    }
})

app.post("/login",async(req,res)=>{
    let userData = req.body;
    try{
        let data = await userModel.findOne({email:userData.email})
        if(data){
            bcrypt.compare(userData.password,data.password,(err,success)=>{
                if(success){
                    jwt.sign(data.email,process.env.secret_key,(err,token)=>{
                        if(token){
                            res.status(201).send({"message":"Token generated successfully","token":token});
                        }else{
                            res.send({"message":"Token generation failed"});
                        }
                    })
                }else{
                    res.send({"message":"Invalid password"});
                }
            })
        }else{
            res.send({"message":"Email not found"});
        }
    }catch(err){
        console.log(err);
    }
})

app.get('/event',middleWare,async(req,res)=>{
    try{
        let data = await eventModel.find();
        res.status(200).send(data);
    }catch(err){
        res.status(500).send({"message":"Internal server error"})
        console.log(err);
    }
})

app.get('/event/:title',middleWare,async(req,res)=>{
    let title = req.params.title;
    try{
        let data = await eventModel.find({title:{$regex:title,$options:'i'}});
        res.status(200).send(data);
    }catch(err){
        res.send({"message":"Invalid Id"});
    }
})

app.post("/registerEvent",middleWare,async(req,res)=>{
    let userData = req.body;
    let userAmount = req.body.paymentAmount;
    let eventID = req.body.eventId;
    try{
        let eventData = await eventModel.findById({_id:eventID});
        if(eventData.registrationFee.amount == userAmount){
            userData.registrationStatus="registered";
            let data = registerModel.create(userData);
            res.status(201).send({"message":"Event registered successfully"}) 
        }
        else{
            res.status(400).send({"message":"Payment amount is not matching"});
        }
    }catch(err){
        res.status(500).send({"message":"Internal server error"})
        console.log(err);
    }
})

app.get("/myRegistrations/:Id",middleWare,async(req,res)=>{
    let userID = req.params.Id;
    try{
        let data = await registerModel.findOne({userId:userID}).populate('userId').populate('eventId')
        res.status(200).send(data);
    }catch(err)
    {
        res.status(500).send("Internal server error");
        console.log(err);
    }
})

app.put("/cancelRegistration/:id",middleWare,async(req,res)=>{
    let id = req.params.id;
    try{
        let data = await registerModel.findByIdAndUpdate(id,{ registrationStatus: "cancelled"});
        if(!data){
            res.status(400).send({"message":"Invalid ID"});
        }
        res.status(200).send({"message":"Registration cancelled successfully"});
    }catch(err){
        res.status(500).send("Internal server error");
        console.log(err);
    }
})

mongoose.connect(process.env.mongo_url)
.then(()=>console.log("connected to mongoDB"))
.catch((err)=>console.log(err));

app.listen(process.env.port,()=>{
    console.log("Server started at port 7175");
})