const express = require("express");
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('./Schemas/UserSchema');
const eventModel = require('./Schemas/EventSchema');

const app = express();
app.use(express.json());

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
                    jwt.sign(data.email,"kavin@3",(err,token)=>{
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

app.get('/event',async(req,res)=>{
    try{
        let data = await eventModel.find();
        res.send(data);
    }catch(err){
        console.log(err);
    }
})

app.get('/event/:id',async(req,res)=>{
    let id = req.params.id;
    try{
        let data = await eventModel.findOne({_id:id});
        res.send(data);
    }catch(err){
        res.send({"message":"Invalid Id"});
    }
})

mongoose.connect('mongodb://localhost:27017/EventRadar')
.then(()=>console.log("connected to mongoDB"))
.catch((err)=>console.log(err));

app.listen(7175,()=>{
    console.log("Server started at port 7175");
})